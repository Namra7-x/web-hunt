(globalThis.TURBOPACK ||= []).push([typeof document == "object" ? document.currentScript : undefined, 43365, e => {
  e.v({
    board: "_0cz0VG_board",
    card: "_0cz0VG_card",
    chart: "_0cz0VG_chart",
    chartViewport: "_0cz0VG_chartViewport",
    checkbox: "_0cz0VG_checkbox",
    completionScale: "_0cz0VG_completionScale",
    controls: "_0cz0VG_controls",
    footerButton: "_0cz0VG_footerButton",
    frame: "_0cz0VG_frame",
    gridLine: "_0cz0VG_gridLine",
    legendSquare: "_0cz0VG_legendSquare",
    metrics: "_0cz0VG_metrics",
    models: "_0cz0VG_models",
    receiptCounts: "_0cz0VG_receiptCounts",
    report: "_0cz0VG_report",
    results: "_0cz0VG_results",
    root: "_0cz0VG_root",
    selection: "_0cz0VG_selection",
    series: "_0cz0VG_series",
    seriesKey: "_0cz0VG_seriesKey",
    settings: "_0cz0VG_settings",
    settingsActions: "_0cz0VG_settingsActions",
    settingsFields: "_0cz0VG_settingsFields",
    settingsGroup: "_0cz0VG_settingsGroup",
    status: "_0cz0VG_status",
    table: "_0cz0VG_table",
    textButton: "_0cz0VG_textButton",
    writerGrid: "_0cz0VG_writerGrid"
  });
}, 629163, e => {
  "use strict";

  var t = e.i(792082);
  var s = e.i(138914);
  var i = e.i(7284);
  var a = e.i(163607);
  var r = e.i(830548);
  var l = e.i(610963);
  var n = e.i(138142);
  var c = e.i(35527);
  var o = e.i(507322);
  var d = e.i(309696);
  var u = e.i(536925);
  var p = e.i(43365);
  function _Component({
    count: e,
    finishScale: i,
    onOpenResults: a,
    model: r,
    selected: l,
    onSelect: n,
    label: c,
    description: o,
    keyboardHelp: d
  }) {
    let u = (0, s.useId)();
    let m = e <= 100 ? 10 : e <= 400 ? 20 : e <= 600 ? 30 : 40;
    let b = Math.ceil(e / m);
    return <t.Fragment><p id={u} className="sr-only">{o} {d}</p><svg role="img" aria-label={c} aria-describedby={u} tabIndex={0} viewBox={`0 0 ${m * 6 - 1} ${b * 6 - 1}`} className={p.default.writerGrid} onKeyDown={t => {
        let s = l ?? 0;
        let i = {
          ArrowRight: s + 1,
          ArrowLeft: s - 1,
          ArrowDown: s + m,
          ArrowUp: s - m,
          Home: 0,
          End: e - 1
        };
        if (t.key === "Enter") {
          t.preventDefault();
          a(l ?? 0);
        }
        if (t.key === "Escape") {
          t.preventDefault();
          n(null);
        }
        if (t.key in i) {
          t.preventDefault();
          n(Math.max(0, Math.min(e - 1, i[t.key])));
        }
      }} onClick={e => {
        let t = e.target.getAttribute("data-writer");
        if (t !== null) {
          n(Number(t));
        }
      }}>{Array.from({
          length: e
        }, (e, s) => {
          let a = r?.stages[s] ?? 0;
          let l = r?.progress[s] ?? 0;
          return <path data-writer={s} fillRule="evenodd" d={`M${s % m * 6} ${Math.floor(s / m) * 6}h5v5h-5Z${a === 7 ? `M${s % m * 6 + 1} ${Math.floor(s / m) * 6 + 1}h1.5v1.5h-1.5Z` : ""}`} style={{
            fill: a === 6 ? `color-mix(in srgb, var(--writer-finished), var(--writer-late) ${i ? Math.max(0, Math.min(100, (r?.completedAtMs[s] ?? 0) * 100 / i)) : 40}%)` : a === 7 ? "var(--color-syntax-error)" : a === 0 ? "var(--writer-waiting)" : `color-mix(in srgb, var(--writer-working), var(--writer-progress) ${l}%)`
          }} key={s} />;
        })}{l !== null ? <rect x={l % m * 6 - 0.5} y={Math.floor(l / m) * 6 - 0.5} width="6" height="6" className={p.default.selection} /> : null}</svg></t.Fragment>;
  }
  let m = e => e == null ? "—" : `${(e / 1000).toLocaleString("en-US", {
    maximumFractionDigits: 2
  })} s`;
  function _Component4({
    data: e,
    model: s,
    name: i,
    design: a,
    finishScale: r,
    onOpenResults: l,
    writers: n,
    time: c,
    totalPushes: o,
    selected: d,
    onSelect: u
  }) {
    let g = s?.finishedClients === n;
    let f = e.labels;
    let x = g ? s.receipts.verifiedCi < s.receipts.pushesAcknowledged ? "fetching" : "finished" : c ? "running" : "ready";
    let y = s?.selectedClient;
    let k = `${n.toLocaleString("en-US")} / ${n.toLocaleString("en-US")}`;
    let v = `${(s?.receipts.pushesAcknowledged ?? 0).toLocaleString("en-US")}${o === null ? "" : ` / ${o.toLocaleString("en-US")}`} ${f.acknowledged} \xb7 ${(s?.receipts.verifiedCi ?? 0).toLocaleString("en-US")} ${f.fetched}`;
    let j = `${(y?.topicAcknowledged ?? 0).toLocaleString("en-US")} ${f.acknowledged} \xb7 ${(y?.ciCompleted ?? 0).toLocaleString("en-US")} ${f.fetched}`;
    let M = `${f.mean}: ${m(y?.meanPushToCiMs)}`;
    return <section className={p.default.card} data-state={x} aria-label={i}><div className="mb-6 flex min-h-12 items-start justify-between gap-3"><h3 className="text-p2 font-medium">{i}</h3><span className={p.default.status}>{f[x]}</span></div><dl className={p.default.metrics}>{[{
          id: "time",
          title: g ? f.finishedPushing : f.simulated,
          value: m(g ? s?.finishMs : c)
        }, {
          id: "latency",
          title: f.mean,
          value: m(s?.meanPushToCiMs)
        }, {
          id: "writers",
          title: f.done,
          value: `${(s?.finishedClients ?? 0).toLocaleString("en-US")} / ${n.toLocaleString("en-US")}`
        }].map(({
          id: e,
          title: s,
          value: i
        }) => <div key={e}><dt>{s}</dt><dd className="grid">{e === "writers" ? <span aria-hidden="true" className="invisible col-start-1 row-start-1 select-none">{k}</span> : null}<span className="col-start-1 row-start-1">{i}</span></dd></div>)}</dl><_Component count={n} finishScale={r} onOpenResults={l} model={s} selected={d} onSelect={u} label={`${i} \xb7 ${f.writers}`} description={e.description} keyboardHelp={e.keyboardHelp} /><p className={p.default.receiptCounts}>{v}</p><div className="mt-6 min-h-20 text-caption text-primary-60">{d === null ? <p>{f.inspect}</p> : <t.Fragment><div className="mb-2 flex items-center justify-between gap-2 text-primary-100"><strong>{f.writer} {(d + 1).toLocaleString("en-US")}</strong><button type="button" className={p.default.textButton} onClick={() => u(null)}>{f.clear}</button></div><p>{j}</p><p>{M}</p><p>{m(y?.totalMs)} {f.time.toLowerCase()}</p></t.Fragment>}</div></section>;
  }
  function _Component2({
    model: e,
    time: i,
    end: a,
    right: r,
    writers: l
  }) {
    let {
      points: n,
      value: c
    } = e.clientFetchProgress;
    let o = (0, s.useMemo)(() => {
      let e = "M50 150";
      for (let t of function (e, t) {
        let s;
        let i;
        let a = [];
        let r = -1;
        let l = () => {
          if (s) {
            a.push(s);
          }
          if (i && i !== s) {
            a.push(i);
          }
        };
        for (let a of e) {
          let e = Math.floor(a.at / t);
          if (e !== r) {
            l();
            s = a;
            r = e;
          }
          i = a;
        }
        l();
        return a;
      }(n, a / Math.max(1, r - 50))) {
        e += `H${(50 + t.at / a * (r - 50)).toFixed(2)}V${(150 - t.value / l * 130).toFixed(2)}`;
      }
      return e;
    }, [n, a, r, l]);
    let d = 50 + (c === e.totalClients ? n.at(-1)?.at ?? i : i) / a * (r - 50);
    return <g style={{
      color: `var(--series-${e.slotId})`
    }}><path d={`${o}H${d}`} className={p.default.series} stroke="currentColor" /><circle cx={d} cy={150 - c / l * 130} r="3" fill="currentColor" /></g>;
  }
  function _Component5({
    models: e,
    designs: i,
    time: a,
    horizon: r,
    writers: l,
    data: n
  }) {
    let c = (0, s.useId)();
    let o = (0, s.useRef)(null);
    let {
      width: d = 1080
    } = (0, u.S)({
      ref: o
    });
    let h = Math.max(50, d - 20);
    let b = `${n.labels.chart}: ${e?.map(e => `${n.models[e.design]} ${e.clientFetchProgress.value.toLocaleString("en-US")} / ${l.toLocaleString("en-US")}`).join(", ") ?? "0"}`;
    let x = Math.max(r, 1000);
    let y = e => 150 - e / l * 130;
    return <section className="mt-8 border-t border-primary-12 pt-6" aria-labelledby={c}><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h3 id={c} className="text-p2 font-medium">{n.labels.chart}</h3><ul className="flex flex-wrap gap-4 text-caption text-primary-60">{i.map((e, s) => <li className="flex items-center gap-2" key={s}><span className={p.default.seriesKey} style={{
              background: `var(--series-${s})`
            }} />{i.filter(t => t === e).length > 1 ? `${n.models[e]} \xb7 ${s + 1}` : n.models[e]}</li>)}</ul></div><div ref={o} className={p.default.chartViewport}><svg viewBox={`0 0 ${d} 190`} height="190" className={p.default.chart} role="img" aria-label={b}>{[0, 0.5, 1].map(e => <g key={e}><path d={`M50 ${y(e * l)}H${h}`} className={p.default.gridLine} /><text x="40" y={y(e * l) + 4} textAnchor="end">{(e * l).toLocaleString("en-US")}</text></g>)}<path d={`M${50 + a / x * (h - 50)} 20V150`} className={p.default.gridLine} strokeDasharray="3 3" />{e?.map(e => <_Component2 model={e} time={a} end={x} right={h} writers={l} key={e.slotId} />)}<text x="50" y="177">{0 .toLocaleString("en-US")}</text><text x={h} y="177" textAnchor="end">{m(r)}</text></svg></div></section>;
  }
  var x = e.i(193903);
  function _Component3({
    data: e,
    settings: i,
    speed: a,
    onSettings: r,
    onSpeed: l
  }) {
    let n = e.labels;
    let c = (0, s.useId)();
    return <div className={p.default.controls}><x.f horizontal={true} label={n.infrastructure} name={`${c}-infrastructure`} value={i.profile} options={["standard", "fast", "ultrafast"].map(t => ({
        id: t,
        value: t,
        label: e.profiles[t]
      }))} onChange={e => r({
        ...i,
        profile: e.value
      })} /><x.f horizontal={true} label={n.speed} name={`${c}-speed`} value={String(a)} options={[1, 5, 10, 30, 60].map(e => ({
        id: String(e),
        value: String(e),
        label: `${e}\xd7`
      }))} onChange={e => l(Number(e.value))} /><x.f horizontal={true} label={n.writers} name={`${c}-writers`} value={String(i.writers)} options={[100, 200, 400, 600, 1000].map(e => ({
        id: String(e),
        value: String(e),
        label: e.toLocaleString("en-US")
      }))} onChange={e => r({
        ...i,
        writers: Number(e.value)
      })} /><label className={p.default.checkbox}><input type="checkbox" checked={i.merge} onChange={e => r({
          ...i,
          merge: e.target.checked,
          batch: false
        })} />{n.merge}</label><label className={p.default.checkbox}><input type="checkbox" checked={i.batch} disabled={!i.merge} onChange={e => r({
          ...i,
          batch: e.target.checked
        })} />{n.batch}</label></div>;
  }
  var k = e.i(673213);
  function _Component7({
    open: i,
    onClose: a,
    frame: r,
    activeMs: n,
    config: c,
    canJump: o,
    onJump: d,
    onSelect: u,
    data: h
  }) {
    let m = (0, s.useRef)(null);
    let [b, g] = (0, s.useState)();
    let [f, x] = (0, s.useState)();
    let [y, j] = (0, s.useState)(false);
    let [M, S] = (0, s.useState)("1");
    let w = r?.models[0].selectedClient?.id;
    (0, s.useEffect)(() => S(String((w ?? 0) + 1)), [w, i]);
    (0, s.useEffect)(() => {
      let t = true;
      Promise.all([e.A(228932), e.A(369644)]).then(([e, s]) => {
        if (t) {
          g(e);
          x(new s.ReceiptCharts());
        }
      }).catch(() => {
        if (t) {
          j(true);
        }
      });
      return () => {
        t = false;
      };
    }, []);
    (0, s.useEffect)(() => {
      if (i) {
        m.current?.showModal();
      } else {
        m.current?.close();
      }
    }, [i]);
    let N = (0, s.useMemo)(() => i && r && c && b && f ? b.resultsHtml(r, c, n, f.html(r, !!c.simulateMerge)) : "", [i, r, c, b, f, n]);
    return <dialog ref={m} onCancel={a} onClose={a} onClick={e => {
      if (e.target !== e.currentTarget) {
        return;
      }
      let t = e.currentTarget.getBoundingClientRect();
      if (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) {
        a();
      }
    }} className={p.default.results} aria-label={h.labels.results}><div className="mb-6 flex items-center justify-between gap-4"><h3 className="text-h4">{h.labels.results}</h3><l.default variant="secondary-button" onClick={a}>{h.labels.close}</l.default></div>{y ? <p role="alert">{h.labels.resultsError}</p> : r ? N ? <div className={p.default.report} dangerouslySetInnerHTML={{
        __html: N
      }} /> : <p role="status">{h.labels.loading}</p> : <p className="text-caption text-primary-60">{h.labels.resultsPrompt}</p>}<div className="mt-6 flex flex-wrap items-end gap-4">{r ? <k.U label="Inspect writer" type="number" min={1} max={r.models[0].totalClients} value={M} onChange={e => {
          S(e);
          let t = Number(e) - 1;
          if (Number.isInteger(t) && t >= 0 && t < r.models[0].totalClients) {
            u(t);
          }
        }} /> : null}<l.default variant="primary-button" disabled={!o} onClick={d}>{h.labels.jumpResults}</l.default></div><p className="mt-6 text-caption text-primary-60">{h.disclaimer}</p></dialog>;
  }
  function j(e, t) {
    let s = t.config ?? e.defaults;
    let i = t.config?.infrastructureProfile === t.profile ? {} : e.profiles[t.profile].settings;
    let a = t.writers * t.pushes;
    return {
      ...s,
      ...i,
      infrastructureProfile: t.profile,
      contributorClients: t.writers,
      clients: t.writers,
      refs: t.writers + 1,
      pushes: a,
      readers: a,
      topicPushes: t.pushes - Number(t.merge),
      simulateMerge: t.merge,
      trunkQueueEnabled: s.simulateMerge === t.merge && s.trunkBatchingEnabled === t.batch ? s.trunkQueueEnabled : t.merge && t.batch,
      trunkBatchingEnabled: t.merge && t.batch,
      readClients: t.readers,
      slots: s.slots.map(e => ({
        ...e,
        settings: Object.fromEntries(Object.entries(e.settings).filter(([e]) => !Object.hasOwn(i, e)))
      }))
    };
  }
  let M = {
    writers: 1000,
    profile: "fast",
    merge: false,
    batch: false,
    pushes: 10,
    readers: 10000
  };
  function S({
    field: e,
    onChange: i
  }) {
    let a = (0, s.useId)();
    let [r, l] = (0, s.useState)(e.value);
    (0, s.useEffect)(() => l(e.value), [e.value]);
    if (e.options) {
      return <x.f label={e.label} name={a} value={e.value} options={e.options.map(([e, t]) => ({
        id: e,
        value: e,
        label: t
      }))} onChange={e => i(e.value)} />;
    } else {
      return <k.U id={a} label={e.label} type="number" required={true} min={e.min} max={e.max} step={e.step === 1 ? 1 : "any"} value={r} onChange={t => {
        l(t);
        let s = Number(t);
        if (t !== "" && Number.isFinite(s) && s >= (e.min ?? -Infinity) && s <= (e.max ?? Infinity) && (e.step !== 1 || Number.isInteger(s))) {
          i(t);
        }
      }} />;
    }
  }
  function _Component6({
    open: i,
    onClose: a,
    data: r,
    settings: n,
    onSettings: c,
    inputs: o
  }) {
    let d = (0, s.useRef)(null);
    let u = (0, s.useId)();
    let [h, m] = (0, s.useState)();
    let [b, g] = (0, s.useState)(false);
    let [f, y] = (0, s.useState)();
    let [k, v] = (0, s.useState)(false);
    (0, s.useEffect)(() => {
      let t = true;
      e.A(15659).then(e => {
        if (t) {
          m(e);
        }
      }).catch(() => {
        if (t) {
          g(true);
        }
      });
      return () => {
        t = false;
      };
    }, []);
    (0, s.useEffect)(() => {
      if (i && o) {
        y(structuredClone(j(o, n)));
        v(n.pauseAtFinish ?? false);
        d.current?.showModal();
      } else {
        d.current?.close();
      }
    }, [i, o, n]);
    let M = i && f && h ? h.describeSettings(f, k) : [];
    function N(e, s) {
      return <div className={p.default.settingsFields}>{e.fields.map(e => <S field={e} onChange={t => {
          var i;
          i = e.key;
          if (f && h) {
            if (i === "pauseAtFinish") {
              v(t === "true");
            } else {
              y(s === undefined ? h.comparisonSetting(f, i, t) : h.modelSetting(f, s, i, t));
            }
          }
          return;
        }} key={e.key} />)}</div>;
    }
    return <dialog ref={d} onCancel={a} onClose={a} onClick={e => {
      if (e.target !== e.currentTarget) {
        return;
      }
      let t = e.currentTarget.getBoundingClientRect();
      if (e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom) {
        a();
      }
    }} className={p.default.settings} aria-labelledby={`${u}-title`}><form onSubmit={e => {
        e.preventDefault();
        if (f) {
          c({
            ...n,
            config: f,
            pauseAtFinish: k,
            profile: f.infrastructureProfile,
            pushes: Number(f.topicPushes) + Number(f.simulateMerge),
            readers: Number(f.readClients),
            merge: !!f.simulateMerge,
            batch: !!f.trunkBatchingEnabled
          });
          a();
        }
      }}><div className="mb-6 flex items-center justify-between gap-4"><h3 id={`${u}-title`} className="text-h4">{r.labels.experimentSettings}</h3><l.default variant="secondary-button" onClick={a}>{r.labels.cancel}</l.default></div>{b ? <p role="alert">{r.labels.settingsError}</p> : h ? null : <p role="status">{r.labels.loading}</p>}{M.map((e, s) => e.title ? <details className={p.default.settingsGroup} key={e.title}><summary>{e.title}</summary>{e.note ? <p className="my-4 text-caption text-primary-60">{e.note}</p> : null}{N(e)}</details> : <div className="mb-6" key={s}><p className="mb-6 text-caption text-primary-60">{e.note}</p>{N(e)}</div>)}{i && f && h ? <details className={p.default.settingsGroup}><summary>{r.labels.compareModels}</summary><div className="my-5"><x.f label="Models to compare, all using the same writer workload" name={`${u}-models`} value={String(f.slots.length)} options={[1, 2, 3].map(e => ({
              id: String(e),
              value: String(e),
              label: String(e)
            }))} onChange={e => y(h.resizeModels(f, Number(e.value)))} /></div>{f.slots.map((e, s) => {
            var i;
            return <details className={p.default.settingsGroup} key={s}><summary>{(i = e.design, `${r.labels.model} ${s + 1} \xb7 ${r.models[i]}`)}</summary><div className="my-5"><x.f label={`Architecture in model ${s + 1}`} name={`${u}-architecture-${s}`} value={e.design} options={["3pc", "wal", "pando"].map(e => ({
                  id: e,
                  value: e,
                  label: r.models[e]
                }))} onChange={e => y(h.changeArchitecture(f, s, e.value))} /></div>{h.describeSettings(f, k, s).map((e, i) => <div key={i}>{N({
                  ...e,
                  fields: e.fields.map(e => ({
                    ...e,
                    label: `${e.label} for model ${s + 1}`
                  }))
                }, s)}</div>)}</details>;
          })}</details> : null}<div className={p.default.settingsActions}><l.default type="submit" variant="primary-button" disabled={!f || !h}>{r.labels.applyReset}</l.default><l.default variant="secondary-button" onClick={a}>{r.labels.cancel}</l.default></div></form></dialog>;
  }
  var N = e.i(154951);
  var C = e.i(430991);
  class L {
    worker;
    view;
    experimentId;
    requestId;
    running;
    pending;
    speed;
    runStartedAt;
    clientId;
    last;
    buffered;
    nextAt;
    histories;
    animation;
    constructor(e, t) {
      this.worker = e;
      this.view = t;
      this.experimentId = -1;
      this.requestId = 0;
      this.running = false;
      this.pending = false;
      this.speed = 60;
      this.clientId = null;
      this.histories = new Map();
      this.animation = 0;
      this.tick = e => {
        if (this.running && this.buffered) {
          this.nextAt ??= e + (this.last && !this.buffered.seeking ? 1000 / this.speed : 0);
          if (e + 0.5 < this.nextAt) {
            this.animation = requestAnimationFrame(this.tick);
            return;
          }
          this.display(this.buffered, e);
        }
      };
      this.receive = e => {
        if (e.data.experimentId === this.experimentId && e.data.type === "computeProgress") {
          this.view.progress?.(e.data);
          return;
        }
        let t = e.data;
        if (t.type !== "second" || t.experimentId !== this.experimentId || t.requestId !== this.requestId) {
          return;
        }
        let s = {
          ...t,
          models: t.models.map(e => {
            let {
              from: t,
              points: s,
              value: i
            } = e.clientFetchProgress;
            let a = this.histories.get(e.slotId) ?? [];
            if (t !== 0 && t !== a.length) {
              throw Error("Pando chart history cursor mismatch");
            }
            let r = t === 0 ? s : s.length ? a.concat(s) : a;
            this.histories.set(e.slotId, r);
            return {
              ...e,
              clientFetchProgress: {
                value: i,
                points: r
              }
            };
          })
        };
        this.pending = false;
        if (s.inspection) {
          this.view.frame(s);
          this.prepareNext();
          return;
        }
        if (s.seeking && !this.running) {
          this.display(s);
        } else {
          this.buffered = s;
          if (this.running) {
            this.animation = requestAnimationFrame(this.tick);
          }
        }
      };
      e.addEventListener("message", this.receive);
    }
    dispose() {
      this.pause();
      this.worker.removeEventListener("message", this.receive);
    }
    reset(e) {
      this.pause();
      this.experimentId = e;
      this.supersede();
      this.last = undefined;
      this.histories.clear();
      this.nextAt = undefined;
      this.runStartedAt = undefined;
    }
    setSpeed(e) {
      this.speed = Math.max(1, Math.min(60, Number(e) || 60));
      this.nextAt = undefined;
    }
    play(e = this.speed, t = performance.timeOrigin + performance.now()) {
      if (!this.running && !this.last?.done) {
        if (!this.last && this.runStartedAt === undefined) {
          this.supersede();
        }
        this.runStartedAt ??= t;
        this.setSpeed(e);
        this.running = true;
        this.view.playing(true);
        this.prepareNext();
      }
    }
    pause() {
      this.running = false;
      cancelAnimationFrame(this.animation);
      this.view.playing(false);
    }
    selectClient(e) {
      this.clientId = e;
      this.supersede();
      this.pending = true;
      this.post({
        type: "inspectClient",
        timeMs: this.last?.timeMs ?? 0,
        timelineIndex: this.last?.timelineIndex ?? -1
      });
    }
    seek(e) {
      this.pause();
      this.requestSeek(e);
    }
    jumpToResults() {
      this.pause();
      this.supersede();
      this.pending = true;
      this.post({
        type: "jumpToResults"
      });
    }
    replay(e = this.speed) {
      this.pause();
      this.setSpeed(e);
      this.running = true;
      this.view.playing(true);
      if (this.last) {
        this.requestSeek(0);
      } else {
        this.prepareNext();
      }
    }
    requestSeek(e) {
      this.supersede();
      this.pending = true;
      this.post({
        type: "seek",
        timeMs: e
      });
    }
    supersede() {
      this.requestId++;
      this.buffered = undefined;
      this.pending = false;
      cancelAnimationFrame(this.animation);
    }
    post(e) {
      this.worker.postMessage({
        ...e,
        experimentId: this.experimentId,
        requestId: this.requestId,
        clientId: this.clientId,
        progressOffsets: Object.fromEntries(Array.from(this.histories, ([e, t]) => [e, t.length]))
      });
    }
    prepareNext() {
      if (!this.running || this.pending) {
        return;
      }
      if (this.buffered) {
        this.animation = requestAnimationFrame(this.tick);
        return;
      }
      let e = this.last;
      let t = (e?.timelineIndex ?? -1) + 1;
      let s = t === 0 ? 0 : (Math.floor((e?.timeMs ?? 0) / 1000) + 1) * 1000;
      this.pending = true;
      this.post({
        type: "second",
        timelineIndex: t,
        throughMs: s,
        afterTimeMs: e?.timeMs,
        runStartedAt: this.runStartedAt,
        resume: e?.paused
      });
    }
    tick;
    display(e, t) {
      this.buffered = undefined;
      this.last = e;
      if (e.done || e.paused) {
        this.pause();
      }
      let s = 1000 / this.speed;
      this.nextAt = t === undefined ? undefined : this.nextAt === undefined || e.seeking || t >= this.nextAt + s ? t + s : this.nextAt + s;
      this.view.frame(e);
      this.prepareNext();
    }
    receive;
  }
  function P({
    data: u
  }) {
    let [h, g] = (0, s.useState)(M);
    let [x, k] = (0, s.useState)(30);
    let [S, B] = (0, s.useState)(false);
    let [$, _] = (0, s.useState)(false);
    let T = function (t, i) {
      let a = C.default;
      let [r, l] = (0, s.useState)(0);
      let [n, c] = (0, s.useState)();
      let [o, d] = (0, s.useState)();
      let [u, p] = (0, s.useState)(false);
      let [h, m] = (0, s.useState)(false);
      let [b, g] = (0, s.useState)();
      let [f, x] = (0, s.useState)(0);
      let [y, k] = (0, s.useState)(null);
      let v = (0, s.useRef)(false);
      let M = (0, s.useRef)(0);
      let S = (0, s.useRef)(null);
      let w = (0, s.useRef)(null);
      let {
        visibilityRef: P,
        isVisible: B
      } = (0, N.f)();
      (0, s.useEffect)(() => {
        m(false);
        if (v.current) {
          p(false);
        }
        v.current = true;
        c(undefined);
        l(0);
        M.current = 0;
        S.current = null;
        d(undefined);
        k(null);
        g(undefined);
        let s = e.r(769688)(Worker, {
          type: "module"
        });
        let i = new L(s, {
          frame(e) {
            c(e);
            l(t => Math.max(t, e.timeMs));
            if (e.done || e.paused) {
              p(false);
            }
          },
          progress: d,
          playing() {}
        });
        i.reset(f);
        w.current = i;
        s.addEventListener("message", ({
          data: e
        }) => {
          if (e.experimentId === f) {
            if (e.type === "ready") {
              m(true);
            }
            if (e.type === "error") {
              g(e.message);
              p(false);
            }
          }
        });
        s.onerror = () => {
          g("The simulation could not complete. Reset to try again.");
          p(false);
        };
        s.postMessage({
          type: "init",
          experimentId: f,
          config: j(a, t),
          pauseAtFinish: {
            enabled: t.pauseAtFinish ?? false
          }
        });
        return () => {
          i.dispose();
          s.terminate();
          w.current = null;
        };
      }, [a, t, f]);
      (0, s.useEffect)(() => {
        if (u && h && B) {
          S.current = performance.now();
          w.current?.play();
        } else {
          w.current?.pause();
        }
        return () => {
          if (S.current !== null) {
            M.current += performance.now() - S.current;
            S.current = null;
          }
        };
      }, [u, h, B]);
      (0, s.useEffect)(() => {
        w.current?.setSpeed(i);
      }, [i, h]);
      return {
        inputs: a,
        activeMs: M.current + (S.current === null ? 0 : performance.now() - S.current),
        shownThrough: r,
        frame: n,
        progress: o,
        ready: h,
        error: b,
        selected: y,
        visibilityRef: P,
        isPlaying: u,
        toggle() {
          if (n?.done && !u) {
            w.current?.replay(i);
          }
          p(!u);
        },
        pause() {
          p(false);
        },
        reset() {
          x(e => e + 1);
        },
        seek(e) {
          p(false);
          w.current?.seek(e);
        },
        select(e) {
          k(e);
          w.current?.selectClient(e);
        },
        results() {
          p(false);
          w.current?.pause();
          if (n) {
            w.current?.selectClient(y);
          }
        },
        jumpToResults() {
          p(false);
          w.current?.jumpToResults();
        }
      };
    }(h, x);
    let A = (0, s.useId)();
    let R = T.frame;
    let O = h.config?.slots ?? T.inputs?.defaults.slots ?? [{
      design: "3pc"
    }, {
      design: "wal"
    }, {
      design: "pando"
    }];
    let I = R?.timeMs ?? 0;
    let G = T.shownThrough;
    return <d.f className={p.default.frame} heading={u.heading} intro={u.intro} playback={false} classes={{
      board: p.default.board
    }} controls={<div className="flex items-center gap-3"><c.f className="self-start" ariaControls={A} isPlaying={T.isPlaying} onTogglePlayback={T.toggle} variant="labeled" /><button type="button" className={(0, i.q)(o.default.labeledControl, "self-start")} onClick={T.reset}><a.f width={16} height={16} aria-hidden="true" />{u.labels.reset}</button></div>}><div ref={T.visibilityRef} className={p.default.root} id={A}><_Component3 data={u} settings={h} speed={x} onSettings={g} onSpeed={k} />{T.error ? <p role="alert" className="mb-4 text-p2">{T.error}</p> : null}<div className={p.default.models} role="region" aria-label={u.labels.modelComparison} tabIndex={0}>{O.map((e, s) => <_Component4 name={O.filter(t => t.design === e.design).length > 1 ? `${u.models[e.design]} \xb7 ${s + 1}` : u.models[e.design]} design={e.design} finishScale={R?.historyComplete ? R.recordedThroughMs : undefined} onOpenResults={e => {
            T.pause();
            T.select(e);
            B(true);
          }} data={u} writers={h.writers} time={I} totalPushes={h.merge && h.batch ? null : h.writers * h.pushes} model={R?.models[s]} selected={T.selected} onSelect={T.select} key={s} />)}</div><_Component5 models={R?.models} designs={O.map(e => e.design)} time={I} horizon={G} writers={h.writers} data={u} /><label className="mt-3 flex flex-wrap items-center gap-4 text-caption text-primary-60">{u.labels.time}<input className="min-w-0 flex-1 accent-primary-100" type="range" min="0" max={Math.ceil(G / 1000) || 1} step="1" value={Math.ceil(I / 1000)} disabled={!R} aria-valuetext={`${m(I)} simulated`} onKeyDown={e => {
            if (e.key === "End" && T.progress?.historyComplete) {
              e.preventDefault();
              T.jumpToResults();
            }
          }} onChange={e => T.seek(Math.min(G, Number(e.target.value) * 1000))} /><output className="tabular-nums">{m(I)}</output></label><div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-caption text-primary-60"><ul className="flex flex-wrap gap-4">{[u.labels.waiting, u.labels.pushing, u.labels.complete].map((e, s) => <li className="flex items-center gap-2" key={e}><span className={p.default.legendSquare} style={{
                background: ["var(--writer-waiting)", "var(--writer-working)", "var(--writer-finished)"][s]
              }} />{e}</li>)}</ul><div className="flex items-center gap-2 text-caption text-primary-60" aria-label={u.labels.completionScale}><span>{m(0)}</span><span className={p.default.completionScale} /><span>{R?.historyComplete ? m(R.recordedThroughMs) : u.labels.later}</span></div><div className="ms-auto flex items-center gap-2"><l.default variant="primary-button" className={p.default.footerButton} aria-haspopup="dialog" onClick={() => {
              T.results();
              B(true);
            }}>{u.labels.results}<r.f viewBox={n.f.ArrowUpRight} width={12} height={undefined} className="size-3" aria-hidden="true" /></l.default><l.default variant="primary-button" className={p.default.footerButton} aria-haspopup="dialog" onClick={() => {
              T.pause();
              _(true);
            }}>{u.labels.settings}</l.default></div></div><p className="mt-6 text-caption text-primary-60">{u.disclaimer}</p><_Component6 open={$} onClose={() => _(false)} data={u} settings={h} inputs={T.inputs} onSettings={g} /><_Component7 open={S} onClose={() => B(false)} frame={R} activeMs={T.activeMs} config={T.inputs ? j(T.inputs, h) : undefined} canJump={!!T.progress?.historyComplete} onJump={T.jumpToResults} onSelect={T.select} data={u} /></div></d.f>;
  }
  e.s(["default", 0, function ({
    data: e
  }) {
    if (e) {
      return <P data={e} />;
    } else {
      return null;
    }
  }], 629163);
}, 430991, (e, t, s) => {
  t.exports = {
    defaults: {
      threepcVariant: "per-ref-quorum",
      threepcLockScope: "ref",
      replicaOneWayMs: 12.5,
      authorityLatency: 3,
      authorityOps: 30000,
      authoritySlots: 512,
      seed: 731,
      pushes: 10000,
      readers: 10000,
      clients: 1000,
      readClients: 10000,
      refs: 1001,
      scenario: "contributors",
      pushRate: 0,
      trunkPct: 70,
      commitsPerPush: 3,
      queueBatch: 4,
      retries: 0,
      retryPolicy: "exponential",
      retryBaseMs: 10,
      retryCapMs: 1000,
      retryJitterPct: 50,
      trunkQueueEnabled: false,
      trunkBatchingEnabled: false,
      trunkBatchSize: 128,
      trunkBatchMs: 0,
      trunkPublication: "direct",
      trunkBatchMode: "single-push",
      mergeContent: "clean",
      mergePreparation: "after-selection",
      trunkPrepareAhead: 1,
      pandoMergeAdvertisement: "trunk",
      simulateMerge: false,
      topicPushes: 10,
      topicDistribution: "balanced",
      contributorBudget: "clients",
      contributorClients: 1000,
      synchronizedStart: true,
      retryMergePct: 10,
      objects: 60,
      objectKiB: 4.266666666666667,
      changeKiB: 256,
      commitMetadataBytes: 256,
      distribution: "lognormal",
      spread: 1,
      compression: 0.2,
      pushSizeBasis: "encoded",
      clientLatency: 2.5,
      backendLatency: 0.5,
      jitter: 0.1,
      tailPct: 0.2,
      tailMs: 4,
      networkMBps: 3125,
      networkSlots: 256,
      clientCpuMBps: 419.4304,
      cpuMBps: 629.1456,
      cpuSlots: 4,
      pandoValidationPct: 8,
      diskIOPS: 10000,
      diskMBps: 524.288,
      diskLatency: 0.7,
      diskSlots: 64,
      slowReplica: 1,
      replicas: 3,
      authorityFailAtMs: 0,
      authorityRecoverMs: 100,
      partitionAtMs: 0,
      partitionDurationMs: 100,
      partitionReplica: 0,
      coordinatorFailAtMs: 0,
      coordinatorRecoverMs: 100,
      protocolTimeoutMs: 500,
      blobMBps: 12500,
      blobLatency: 8,
      blobSlots: 2048,
      kvOps: 30000,
      kvLatency: 3,
      kvSlots: 512,
      logOps: 20000,
      logLatency: 35,
      kvKeyOps: 30000,
      kvPartitions: 32,
      kvPartitionOps: 30000,
      pandoUploadMode: "retain",
      uploadBlockMiB: 4,
      pandoStageBlockReplyDelayMs: 0,
      pandoStageBlockRetryDelayMs: 0,
      pandoBlockListReplyDelayMs: 0,
      pandoMetadataOps: 6,
      pandoReadSlots: 32,
      blobOps: 30000,
      cachePct: 50,
      readMode: "coalesced",
      readCoalesce: 16,
      ioChunkKiB: 256,
      walFetch: "repack",
      uriReusePct: 100,
      walGroup: "ref",
      compressionReusePct: 50,
      packOverheadPct: 0,
      pandoRouting: "direct",
      pandoPackTransport: "uris",
      walCatchupPackSlots: 8,
      walImplementation: "walgit",
      walGossipEnabled: true,
      walGossipDelayMs: 2,
      walGossipLossPct: 0,
      walWriterMode: "competing",
      walUnavailableWriter: 0,
      walUnavailableFromMs: 0,
      walUnavailableForMs: 0,
      walFailureDetectionMs: 100,
      writers: 5,
      batchSize: 16,
      batchMs: 2,
      maintenanceMBps: 160,
      maintenanceEvery: 24,
      compactionSelection: "exact",
      compactionEnabled: true,
      compactionWorkers: 2,
      compactionFanout: [24, 4, 4, 4],
      compactionMiB: [16, 64, 256, 1024],
      compactionRewrite: true,
      compactionRatio: 1,
      ciPct: 100,
      ciHave: "recent-master",
      measurementMasterLag: 1,
      trunkCiCheckout: "shared",
      ownReadPct: 0,
      trunkReadPct: 25,
      readArrivalMs: 5,
      warmPct: 80,
      rejectPct: 0,
      clientLinkMBps: 125,
      backendNicMBps: 3125,
      diskSyncLatency: 0.7,
      blobReadLatency: 8,
      blobWriteLatency: 35,
      blobReadOps: 30000,
      blobWriteOps: 20000,
      kvReadLatency: 1,
      kvWriteLatency: 3,
      backendCpuMBps: 629.1456,
      serviceVariation: "seeded",
      diskJitter: 0.12,
      diskTailPct: 1,
      diskTailMs: 10,
      syncJitter: 0.16,
      syncTailPct: 0.5,
      syncTailMs: 6,
      blobJitter: 0.16,
      blobTailPct: 0.5,
      blobTailMs: 20,
      metadataJitter: 0.12,
      metadataTailPct: 0.3,
      metadataTailMs: 4,
      infrastructureProfile: "fast",
      pushSizeKiB: 256,
      slots: [{
        design: "3pc",
        settings: {
          replicas: 5,
          threepcVariant: "per-ref-quorum",
          replicaOneWayMs: 12.5
        }
      }, {
        design: "wal",
        settings: {
          replicas: 5,
          walWriterMode: "competing",
          writers: 5
        }
      }, {
        design: "pando",
        settings: {
          replicas: 5
        }
      }]
    },
    profiles: {
      standard: {
        label: "Standard",
        note: "Synthetic baseline · 100 Mbps per client · four outstanding disk requests, 18 ms durable flush",
        settings: {
          clientLinkMBps: 12.5,
          clientLatency: 5,
          backendLatency: 1,
          backendNicMBps: 1250,
          networkMBps: 1250,
          diskIOPS: 3000,
          diskMBps: 131.072,
          diskLatency: 1,
          diskSyncLatency: 18,
          diskSlots: 4,
          blobReadLatency: 35,
          blobWriteLatency: 50,
          blobReadOps: 5500,
          blobWriteOps: 3500,
          blobMBps: 5000,
          blobSlots: 1024,
          blobLatency: 35,
          blobOps: 5500,
          logLatency: 50,
          logOps: 3500,
          kvReadLatency: 3,
          kvWriteLatency: 9,
          kvLatency: 9,
          kvOps: 10000,
          kvSlots: 256,
          kvKeyOps: 10000,
          kvPartitionOps: 10000,
          authorityLatency: 9,
          authorityOps: 10000,
          authoritySlots: 256,
          backendCpuMBps: 419.4304,
          cpuMBps: 419.4304,
          clientCpuMBps: 209.7152,
          serviceVariation: "seeded",
          jitter: 0.1,
          tailPct: 0.2,
          tailMs: 10,
          diskJitter: 0.12,
          diskTailPct: 1,
          diskTailMs: 15,
          syncJitter: 0.16,
          syncTailPct: 0.5,
          syncTailMs: 25,
          blobJitter: 0.16,
          blobTailPct: 0.5,
          blobTailMs: 60,
          metadataJitter: 0.12,
          metadataTailPct: 0.3,
          metadataTailMs: 12
        }
      },
      fast: {
        label: "Fast",
        note: "Synthetic datacenter SSD · 0.7 ms base plus 0.7 ms durable flush · 10,000 IOPS, 500 MiB/s, 64 outstanding",
        settings: {
          clientLinkMBps: 125,
          clientLatency: 2.5,
          backendLatency: 0.5,
          backendNicMBps: 3125,
          networkMBps: 3125,
          diskIOPS: 10000,
          diskMBps: 524.288,
          diskLatency: 0.7,
          diskSyncLatency: 0.7,
          diskSlots: 64,
          blobReadLatency: 8,
          blobWriteLatency: 35,
          blobReadOps: 30000,
          blobWriteOps: 20000,
          blobMBps: 12500,
          blobSlots: 2048,
          blobLatency: 8,
          blobOps: 30000,
          logLatency: 35,
          logOps: 20000,
          kvReadLatency: 1,
          kvWriteLatency: 3,
          kvLatency: 3,
          kvOps: 30000,
          kvSlots: 512,
          kvKeyOps: 30000,
          kvPartitionOps: 30000,
          authorityLatency: 3,
          authorityOps: 30000,
          authoritySlots: 512,
          backendCpuMBps: 629.1456,
          cpuMBps: 629.1456,
          clientCpuMBps: 419.4304,
          serviceVariation: "seeded",
          jitter: 0.1,
          tailPct: 0.2,
          tailMs: 4,
          diskJitter: 0.12,
          diskTailPct: 1,
          diskTailMs: 10,
          syncJitter: 0.16,
          syncTailPct: 0.5,
          syncTailMs: 6,
          blobJitter: 0.16,
          blobTailPct: 0.5,
          blobTailMs: 20,
          metadataJitter: 0.12,
          metadataTailPct: 0.3,
          metadataTailMs: 4
        }
      },
      ultrafast: {
        label: "Ultrafast",
        note: "Synthetic high-performance inputs · 1.8 ms durable metadata write, 48,000 row operations/s shared by all backends",
        settings: {
          clientLinkMBps: 1250,
          clientLatency: 0.5,
          backendLatency: 0.2,
          backendNicMBps: 12500,
          networkMBps: 12500,
          diskIOPS: 64000,
          diskMBps: 1000,
          diskLatency: 0.5,
          diskSyncLatency: 0.5,
          diskSlots: 128,
          blobReadLatency: 3,
          blobWriteLatency: 5,
          blobReadOps: 200000,
          blobWriteOps: 100000,
          blobMBps: 50000,
          blobSlots: 4096,
          blobLatency: 3,
          blobOps: 200000,
          logLatency: 5,
          logOps: 100000,
          kvReadLatency: 0.3,
          kvWriteLatency: 1.8,
          kvLatency: 1.8,
          kvOps: 48000,
          kvSlots: 1024,
          kvKeyOps: 100000,
          kvPartitionOps: 100000,
          authorityLatency: 1.8,
          authorityOps: 100000,
          authoritySlots: 1024,
          backendCpuMBps: 838.8608,
          cpuMBps: 838.8608,
          clientCpuMBps: 838.8608,
          serviceVariation: "seeded",
          jitter: 0.1,
          tailPct: 0.2,
          tailMs: 2,
          diskJitter: 0.12,
          diskTailPct: 1,
          diskTailMs: 4,
          syncJitter: 0.16,
          syncTailPct: 0.5,
          syncTailMs: 2,
          blobJitter: 0.16,
          blobTailPct: 0.5,
          blobTailMs: 8,
          metadataJitter: 0.12,
          metadataTailPct: 0.3,
          metadataTailMs: 2
        }
      }
    }
  };
}, 520772, e => {
  e.q("/_next/static/immutable/media/worker.13vlmdotveau9.js");
}, 769688, e => {
  e.v(e.r(510914).f("static/immutable/chunks/turbopack-worker-17xj571juv_5b.js", ["static/immutable/chunks/2j3g8nbh_md8b.js", "static/immutable/chunks/3v69yhw0dq1lg.js", "static/immutable/chunks/447rjd7kc9-9o.js", "static/immutable/chunks/turbopack-1ud6ef20rvyvk.js", "static/immutable/chunks/turbopack-3h_ctkfaeun7f.js"]));
}]);