(globalThis.TURBOPACK ||= []).push([typeof document == "object" ? document.currentScript : undefined, 529063, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(22074);
  var i = e.i(7284);
  var n = e.i(610963);
  var a = e.i(517172);
  var l = e.i(347706);
  let s = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  function o(e) {
    let t = e instanceof Date ? e : new Date(e);
    if (!Number.isNaN(t.getTime())) {
      return t.toISOString().replaceAll("-", "").replaceAll(":", "").replace(/\.\d{3}Z$/, "Z");
    }
  }
  function c(e) {
    return e.replaceAll("\\", "\\\\").replaceAll(/\r\n|\r|\n/g, "\\n").replaceAll(";", "\\;").replaceAll(",", "\\,");
  }
  function u(e) {
    if (e === undefined) {
      return false;
    }
    for (let t of e) {
      let e = t.charCodeAt(0);
      if (e <= 8 || e === 11 || e === 12 || e >= 14 && e <= 31 || e === 127) {
        return true;
      }
    }
    return false;
  }
  function d(e) {
    let t = new TextEncoder();
    let r = [];
    let i = "";
    for (let n of e) {
      if (i && t.encode(i + n).length > 75) {
        r.push(i);
        i = ` ${n}`;
      } else {
        i += n;
      }
    }
    r.push(i);
    return r.join("\r\n");
  }
  function m(e) {
    var t;
    let r = new Date(e.startDateTime);
    let i = new Date(e.endDateTime);
    return (t = e.eventSlug).length <= 255 && s.test(t) && !!e.title.trim() && !u(e.title) && !u(e.description) && !u(e.location) && !Number.isNaN(r.getTime()) && !Number.isNaN(i.getTime()) && i > r;
  }
  function f(e) {
    let t = e?.trim();
    if (t) {
      try {
        if (new URL(t).protocol === "https:") {
          return t;
        } else {
          return null;
        }
      } catch {
        return null;
      }
    }
  }
  function p(e) {
    return new Date(e).toISOString().replaceAll("-", "").replaceAll(":", "").replace(/\.\d{3}Z$/, "Z");
  }
  let h = ["google", "outlook", "ics"];
  let g = {
    google: function (e, t) {
      let r;
      let i = f(t);
      if (i === null) {
        return null;
      } else {
        return {
          href: i ?? ((r = new URL("https://calendar.google.com/calendar/render")).searchParams.set("action", "TEMPLATE"), r.searchParams.set("text", e.title), r.searchParams.set("dates", `${p(e.startDateTime)}/${p(e.endDateTime)}`), e.description && r.searchParams.set("details", e.description), e.location && r.searchParams.set("location", e.location), r.toString()),
          external: true,
          rel: "noreferrer nofollow"
        };
      }
    },
    outlook: function (e, t) {
      let r;
      let i = f(t);
      if (i === null) {
        return null;
      } else {
        return {
          href: i ?? ((r = new URL("https://outlook.office.com/calendar/0/action/compose")).searchParams.set("path", "/calendar/action/compose"), r.searchParams.set("rru", "addevent"), r.searchParams.set("startdt", new Date(e.startDateTime).toISOString()), r.searchParams.set("enddt", new Date(e.endDateTime).toISOString()), r.searchParams.set("subject", e.title), r.searchParams.set("allday", "false"), e.description && r.searchParams.set("body", e.description), e.location && r.searchParams.set("location", e.location), r.toString()),
          external: true,
          rel: "noreferrer nofollow"
        };
      }
    },
    ics: function (e, t) {
      let r = f(t);
      if (r === null) {
        return null;
      } else if (r) {
        return {
          href: r,
          rel: "noreferrer nofollow",
          download: `${e.eventSlug}.ics`,
          prefetch: false,
          icon: "arrow-down-open-base-download",
          iconPosition: "right"
        };
      } else {
        return {
          icon: "arrow-down-open-base-download",
          iconPosition: "right",
          onClick: () => {
            let t;
            let r;
            let i;
            t = new Blob([function (e, t = new Date()) {
              let r = o(t);
              let i = o(e.startDateTime);
              let n = o(e.endDateTime);
              if (!m(e) || !r || !i || !n) {
                throw Error("Invalid calendar event data");
              }
              let a = `openai.com:event-calendar:${e.eventSlug}`;
              let l = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//OpenAI//Event Calendar//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT", `UID:${a}`, `DTSTAMP:${r}`, `DTSTART:${i}`, `DTEND:${n}`, `SUMMARY:${c(e.title)}`, ...(e.description ? [`DESCRIPTION:${c(e.description)}`] : []), ...(e.location ? [`LOCATION:${c(e.location)}`] : []), "END:VEVENT", "END:VCALENDAR"];
              return `${l.map(d).join("\r\n")}\r
`;
            }(e)], {
              type: "text/calendar;charset=utf-8"
            });
            r = URL.createObjectURL(t);
            (i = document.createElement("a")).href = r;
            i.download = `${e.eventSlug}.ics`;
            document.body.appendChild(i);
            i.click();
            document.body.removeChild(i);
            URL.revokeObjectURL(r);
            return;
          }
        };
      }
    }
  };
  let v = (0, r.W)({
    googleCalendar: {
      id: "S88XCZ",
      defaultMessage: [{
        type: 0,
        value: "Google Calendar"
      }]
    },
    outlook: {
      id: "8Ac5aE",
      defaultMessage: [{
        type: 0,
        value: "Outlook"
      }]
    },
    downloadCalendarFile: {
      id: "gtwkBM",
      defaultMessage: [{
        type: 0,
        value: "Download calendar file"
      }]
    }
  });
  e.s(["default", 0, function ({
    eventSlug: e,
    title: r,
    description: s,
    location: o,
    startDateTime: c,
    endDateTime: u,
    googleCalendarUrl: d,
    outlookCalendarUrl: f,
    icsDownloadUrl: p,
    contentfulDebugAttributes: y
  }) {
    let b = (0, a.f)();
    if (!e || !r || !c || !u) {
      return null;
    }
    let x = function ({
      eventData: e,
      authoredUrls: t,
      labels: r
    }) {
      if (m(e)) {
        return h.map(i => {
          let n = g[i](e, t[i]);
          if (n) {
            return {
              type: i,
              label: r[i],
              analyticsAction: `${e.eventSlug}-${i}`,
              buttonProps: n
            };
          } else {
            return null;
          }
        }).filter(e => e !== null);
      } else {
        return [];
      }
    }({
      eventData: {
        eventSlug: e,
        title: r,
        description: s,
        location: o,
        startDateTime: c,
        endDateTime: u
      },
      authoredUrls: {
        google: d,
        outlook: f,
        ics: p
      },
      labels: {
        google: b.formatMessage(v.googleCalendar),
        outlook: b.formatMessage(v.outlook),
        ics: b.formatMessage(v.downloadCalendarFile)
      }
    });
    if (x.length === 0) {
      return null;
    } else {
      return <div {...y} className={(0, i.q)(l.d, l.D)}><ul className="col-span-full flex max-w-none flex-wrap items-center justify-start gap-5">{x.map(e => <li key={e.type}><n.default variant="primary-button" analyticsAction={e.analyticsAction} {...e.buttonProps}>{e.label}</n.default></li>)}</ul></div>;
    }
  }], 529063);
}, 507322, e => {
  e.v({
    control: "lvJ3yW_control",
    idle: "lvJ3yW_idle",
    labeledControl: "lvJ3yW_labeledControl",
    labeledControlIcon: "lvJ3yW_labeledControlIcon"
  });
}, 35527, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(345441);
  var i = e.i(352535);
  var n = e.i(22074);
  var a = e.i(7284);
  var l = e.i(138914);
  var s = e.i(536925);
  var o = e.i(25027);
  var c = e.i(49585);
  var u = e.i(517172);
  var d = e.i(507322);
  let m = (0, n.W)({
    pause: {
      id: "XM+ViD",
      defaultMessage: [{
        type: 0,
        value: "Pause animation"
      }]
    },
    play: {
      id: "YQieJy",
      defaultMessage: [{
        type: 0,
        value: "Play animation"
      }]
    },
    pauseLabel: {
      id: "d5ta2T",
      defaultMessage: [{
        type: 0,
        value: "Pause"
      }]
    },
    playLabel: {
      id: "Xfc6yr",
      defaultMessage: [{
        type: 0,
        value: "Play"
      }]
    }
  });
  e.s(["f", 0, function ({
    ariaControls: e,
    className: n,
    isPlaying: f,
    onTogglePlayback: p,
    variant: h = "icon"
  }) {
    let g = (0, u.f)();
    let v = g.formatMessage(f ? m.pause : m.play);
    let {
      buttonRef: y,
      hidePause: b
    } = function (e, t) {
      let r = (0, s.T)("(hover: none) and (pointer: coarse)", {
        initializeWithValue: false
      });
      let [i, n] = (0, l.useState)(false);
      let a = (0, l.useCallback)(e => {
        if (e.intersectionRatio === 1) {
          n(true);
        }
      }, []);
      let [, o] = (0, c.f)({
        enabled: e && r && !i,
        threshold: 1,
        onChange: a
      });
      let [u, d] = (0, l.useState)(false);
      (0, l.useEffect)(() => {
        let e;
        if (!r || !i || !t) {
          return;
        }
        let n = o.current?.closest("[class~=\"group/animation-playback\"]");
        if (n) {
          a();
          n.addEventListener("click", a);
          return () => {
            window.clearTimeout(e);
            n.removeEventListener("click", a);
          };
        }
        function a() {
          d(false);
          window.clearTimeout(e);
          e = window.setTimeout(() => d(true), 3000);
        }
      }, [i, o, t, r]);
      return {
        buttonRef: o,
        hidePause: r && t && u
      };
    }(h === "icon", f);
    if (h === "labeled") {
      let l = g.formatMessage(f ? m.pauseLabel : m.playLabel);
      return <button aria-controls={e} aria-label={v} className={(0, a.q)(d.default.labeledControl, n)} onClick={p} title={v} type="button"><span className={d.default.labeledControlIcon} aria-hidden="true">{f ? <r.f width={14} height={14} /> : <i.f width={14} height={14} />}</span><span>{l}</span></button>;
    }
    return <o.default ref={y} ariaControls={e} ariaLabel={v} className={(0, a.q)(d.default.control, {
      [d.default.idle]: b
    }, n)} icon={f ? "pause-sm-fill" : "play-sm-fill"} onClick={p} size={32} title={v} transition="opacity" variant="primary-inverse-icon-button" />;
  }]);
}, 958768, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(138914);
  var n = e.i(839559);
  var a = e.i(316260);
  let _Component = ({
    isOpen: e
  }) => {
    let i = "ease-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity motion-reduce:transition-none";
    return <span aria-hidden={true} className="relative size-3.5 shrink-0"><a.f height={undefined} width={12} className={(0, r.q)(i, "size-3", {
        "duration-fast": e,
        "duration-medium": !e,
        "opacity-100": !e,
        "opacity-0": e
      })} /><n.f height={undefined} width={16} className={(0, r.q)(i, "size-4", {
        "duration-fast": e,
        "duration-medium": !e,
        "opacity-0": !e,
        "opacity-100": e
      })} /></span>;
  };
  var s = e.i(347706);
  var o = e.i(439863);
  e.s(["default", 0, ({
    label: e,
    children: n,
    contentfulDebugAttributes: a
  }) => {
    let c = (0, i.useId)();
    let u = (0, i.useId)();
    let d = (0, i.useContext)(o.f);
    let [m, f] = (0, i.useState)("closed");
    let p = m !== "closed";
    let h = (0, i.useCallback)(() => {
      d?.();
      f("anchor");
    }, [d]);
    return <section {...a}><div className={(0, r.q)(s.d, s.D)}><button id={u} type="button" className={(0, r.q)("col-span-full flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-2 p-5 text-cta select-none", s.A)} aria-expanded={p} aria-controls={c} onClick={() => f(e => e === "closed" ? "open" : "closed")}><span>{e}</span><_Component isOpen={p} /></button></div><div id={c} role="region" aria-labelledby={u} aria-hidden={!p} inert={!p} className={(0, r.q)("grid overflow-clip", m !== "anchor" && "transition-[grid-template-rows] duration-medium motion-reduce:transition-none", {
        "grid-rows-[0fr] contain-paint": !p,
        "grid-rows-[1fr]": p
      })}><div className="min-h-0 overflow-clip"><div className="flex flex-col gap-20 pt-20 @md:gap-30 @md:pt-30"><o.f.Provider value={h}>{n}</o.f.Provider></div></div></div></section>;
  }], 958768);
}, 439863, e => {
  "use strict";

  let t = (0, e.i(138914).createContext)(null);
  e.s(["f", 0, t]);
}, 503691, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(197569);
  var i = e.i(7284);
  var n = e.i(733873);
  var a = e.i(138914);
  var l = e.i(25027);
  var s = e.i(148527);
  var o = e.i(517172);
  var c = e.i(855541);
  var u = e.i(958361);
  var d = e.i(997043);
  var m = e.i(447251);
  var f = e.i(561125);
  let p = {
    type: "spring",
    stiffness: 600,
    damping: 40
  };
  let h = "data-[state=closed]:duration-350 md:data-[state=closed]:duration-300";
  let _Component2 = e => <n.f.div {...e} aria-hidden="true" className="absolute inset-x-0 top-4 z-20 h-1.5 cursor-grab touch-none before:absolute before:inset-x-0 before:-inset-y-4 before:content-[''] active:cursor-grabbing md:hidden"><div className="mx-auto h-full w-24 rounded-full bg-primary-12" /></n.f.div>;
  e.s(["default", 0, ({
    id: e,
    trigger: v,
    isComponentTrigger: y,
    title: b,
    width: x,
    children: w,
    contentfulDebugAttributes: E
  }) => {
    let A;
    let L;
    let S;
    let N;
    let C;
    let j;
    let k;
    let M = (0, o.f)();
    let [I, O] = (0, a.useState)(false);
    let [T, _] = (0, a.useState)(false);
    let R = (0, a.useRef)(null);
    let D = (0, a.useRef)(null);
    let P = (0, a.useId)();
    let B = (0, a.useId)();
    let q = (0, a.useRef)("keyboard");
    A = (0, a.useRef)(null);
    L = (0, a.useRef)(0);
    S = (0, d.f)(0);
    N = (0, m.f)();
    C = (0, f.f)(S, e => Math.max(0, 1 - e / (A.current?.offsetHeight ?? window.innerHeight)));
    j = () => {
      requestAnimationFrame(() => requestAnimationFrame(() => O(false)));
    };
    k = () => S.set(0);
    let {
      dragOffset: K,
      overlayOpacity: F,
      sheetRef: H,
      resetDragOffset: z,
      handlePanStart: $,
      handlePan: U,
      handlePanEnd: G
    } = {
      dragOffset: S,
      overlayOpacity: C,
      sheetRef: A,
      resetDragOffset: k,
      handlePanStart: () => {
        S.stop();
        L.current = S.get();
      },
      handlePan: (e, {
        offset: t
      }) => {
        S.set(Math.max(0, L.current + t.y));
      },
      handlePanEnd: (e, {
        offset: t,
        velocity: r
      }) => {
        let i;
        let n = Math.max(0, L.current + t.y);
        i = r.y;
        let a = n > 120 || n > 24 && i > 600;
        S.set(n);
        if (N) {
          if (a) {
            O(false);
          } else {
            k();
          }
        } else {
          requestAnimationFrame(() => {
            if (a) {
              var e;
              var t;
              let i;
              let a;
              let l = (A.current?.getBoundingClientRect().height ?? window.innerHeight) + 1;
              (0, u.f)(S, l, {
                ...(i = Math.min(0.32, Math.max(0.18, (e = Math.max(1, l - n)) / Math.max(t = r.y, 1800))), a = Math.min(1.5, Math.max(0, t) * i / e), {
                  type: "tween",
                  duration: i,
                  ease: e => e * (a + (1 - a) * e)
                }),
                onComplete: j
              });
              return;
            }
            (0, u.f)(S, 0, {
              ...p,
              velocity: r.y
            });
          });
        }
      }
    };
    (0, a.useEffect)(() => {
      let e;
      if (!I) {
        return;
      }
      let t = requestAnimationFrame(() => {
        e = requestAnimationFrame(() => {
          _(true);
        });
      });
      return () => {
        cancelAnimationFrame(t);
        if (e !== undefined) {
          cancelAnimationFrame(e);
        }
      };
    }, [I]);
    let V = e => {
      if (e) {
        _(false);
        q.current = "keyboard";
        z();
      }
      O(e);
    };
    let W = (0, a.useEffectEvent)(e => {
      R.current = e;
      V(true);
    });
    (0, a.useEffect)(() => {
      if (e) {
        c.f.set(e, e => W(e));
        return () => {
          c.f.delete(e);
        };
      }
    }, [e]);
    let Y = e ? {
      "aria-controls": e
    } : undefined;
    let J = !I && K.get() > 0;
    return <r.F open={I} onOpenChange={V}>{y ? <div {...E} className="relative isolate self-start"><div aria-hidden="true" className="pointer-events-none relative z-0" id={P} inert={true}>{v}</div><span aria-hidden="true" className="sr-only" id={B}>{b}</span><r.d asChild={true} {...Y}><button aria-labelledby={`${P} ${B}`} className="absolute inset-0 z-1 cursor-pointer rounded-md focus:outline-none focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-primary-44" type="button" /></r.d></div> : <r.d {...Y} asChild={true} className="w-fit max-w-full place-self-start text-start">{v}</r.d>}<r.z><r.k asChild={true}><div style={{
            animation: J ? "none" : undefined
          }} className={(0, i.q)(s.P, h, "fixed inset-0 transition-opacity duration-300 ease-primary data-[state=closed]:animate-side-panel-overlay-hide data-[state=closed]:fill-mode-forwards motion-reduce:animate-none motion-reduce:transition-none", T ? "opacity-100" : "opacity-0")}><n.f.div aria-hidden="true" className="absolute inset-0 bg-scrim-dark-75" style={{
              opacity: F
            }} /></div></r.k><r.c {...e && {
          id: e
        }} aria-describedby={undefined} asChild={true} onClick={e => {
          let t;
          if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !(e.target instanceof Element)) {
            return;
          }
          let r = e.target.closest("a[href^=\"#\"]");
          if (!r || !e.currentTarget.contains(r) || e.defaultPrevented && window.location.hash !== r.hash || r.target && r.target !== "_self" || r.hasAttribute("download")) {
            return;
          }
          try {
            t = decodeURIComponent(r.hash.slice(1));
          } catch {
            return;
          }
          let i = document.getElementById(t);
          if (i && !e.currentTarget.contains(i)) {
            D.current = i;
            O(false);
          }
        }} onCloseAutoFocus={e => {
          let t = D.current;
          let r = R.current;
          R.current = null;
          D.current = null;
          if (t?.isConnected) {
            e.preventDefault();
            if (t.tabIndex < 0 && !t.hasAttribute("tabindex")) {
              t.tabIndex = -1;
            }
            t.focus({
              preventScroll: true
            });
            t.scrollIntoView({
              block: "start"
            });
          } else if (q.current === "pointer") {
            e.preventDefault();
          } else if (r?.isConnected) {
            e.preventDefault();
            r.focus({
              preventScroll: true
            });
          }
          q.current = "keyboard";
        }} onKeyDownCapture={() => {
          q.current = "keyboard";
        }} onPointerDownCapture={() => {
          q.current = "pointer";
        }} onPointerDownOutside={() => {
          q.current = "pointer";
        }}><div style={{
            insetInlineEnd: 0,
            animation: J ? "none" : undefined
          }} className={(0, i.q)(s.g, h, "fixed top-1/5 bottom-0 h-auto w-full transition-transform duration-300 ease-primary outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-bottom-full motion-reduce:animate-none motion-reduce:transition-none md:inset-y-0 md:h-screen md:data-[state=closed]:animate-side-panel-hide [&~[data-dotcom-chart-tooltip-scope]]:z-56!", T ? "translate-0" : "translate-y-full md:translate-inline-full md:translate-y-0", x === "wide" ? "md:max-w-md" : "md:max-w-[556px]")}><n.f.div ref={H} style={{
              y: K
            }} className="relative size-full rounded-t-md border-t border-primary-12 bg-background text-primary-100 shadow-lg md:rounded-none md:border-s md:border-t-0"><_Component2 onPanStart={$} onPan={U} onPanEnd={G} /><r.K asChild={true}><l.default ariaLabel={M.formatMessage({
                  id: "RIoZrd",
                  defaultMessage: [{
                    type: 0,
                    value: "Close drawer"
                  }]
                })} className="absolute inset-e-5 top-5 z-30" icon="xmark-lg" size={32} variantClassName="bg-primary-solid-4 text-primary-100 hover:bg-primary-solid-12 focus:outline-primary-12" /></r.K><div className="style-scrollbars-mobile-hidden h-full overflow-y-auto overscroll-y-contain rounded-[inherit]"><div className="flex min-w-0 flex-col gap-5 px-5 pt-10 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:pt-5"><r.Z className="flex min-h-8 items-center pe-11 text-p2 text-primary-60">{b}</r.Z>{w}</div></div></n.f.div></div></r.c></r.z></r.F>;
  }], 503691);
}, 402033, e => {
  "use strict";

  var t = e.i(138914);
  var r = e.i(855384);
  let i = (0, t.memo)(function ({
    hashedExperimentName: e
  }) {
    (0, r.f)({
      hashedExperimentName: e
    });
    return null;
  });
  e.s(["default", 0, i]);
}, 573575, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(138914);
  var n = e.i(610963);
  var a = e.i(673213);
  var l = e.i(607191);
  var s = e.i(193903);
  var o = e.i(517172);
  var c = e.i(347706);
  var u = e.i(22074);
  let d = {
    search: (0, u.U)({
      id: "onEt/5",
      defaultMessage: [{
        type: 0,
        value: "Search links"
      }]
    }),
    all: (0, u.U)({
      id: "ZkPP8m",
      defaultMessage: [{
        type: 0,
        value: "All"
      }]
    }),
    clearSearch: (0, u.U)({
      id: "NtEQ4a",
      defaultMessage: [{
        type: 0,
        value: "Clear search"
      }]
    }),
    results: (0, u.U)({
      id: "NrP2rH",
      defaultMessage: [{
        type: 6,
        value: "count",
        options: {
          one: {
            value: [{
              type: 7
            }, {
              type: 0,
              value: " result"
            }]
          },
          other: {
            value: [{
              type: 7
            }, {
              type: 0,
              value: " results"
            }]
          }
        },
        offset: 0,
        pluralType: "cardinal"
      }]
    }),
    empty: (0, u.U)({
      id: "d9fW5s",
      defaultMessage: [{
        type: 0,
        value: "No matching links. Try changing your search or filters."
      }]
    }),
    noLinks: (0, u.U)({
      id: "xpY59I",
      defaultMessage: [{
        type: 0,
        value: "No links available."
      }]
    }),
    loadMore: (0, u.U)({
      id: "OdrPWj",
      defaultMessage: [{
        type: 0,
        value: "Load more"
      }]
    })
  };
  function m(e, t) {
    if (e.filters && Object.hasOwn(e.filters, t)) {
      return e.filters[t];
    } else {
      return [];
    }
  }
  function f(e, t) {
    return e.normalize("NFKC").toLocaleLowerCase(t).replace(/[\p{P}\p{S}]+/gu, " ").replace(/\s+/g, " ").trim();
  }
  e.s(["default", 0, function ({
    items: e,
    searchable: u = false,
    filters: p = [],
    pageSize: h = 20
  }) {
    if (!Number.isSafeInteger(h) || h < 1) {
      throw RangeError("LinkList pageSize must be a positive integer.");
    }
    let {
      formatMessage: g,
      locale: v
    } = (0, o.f)();
    let y = (0, i.useId)();
    let [b, x] = (0, i.useState)("");
    let [w, E] = (0, i.useState)(new Map());
    let [A, L] = (0, i.useState)(h);
    let S = (0, i.useRef)(null);
    let N = f(b, v);
    let C = e.filter(e => p.every(({
      field: t
    }) => {
      let r = w.get(t);
      return !r || m(e, t).includes(r);
    }) && (!u || !N || f([e.title, e.description ?? "", ...p.flatMap(({
      field: t,
      options: r
    }) => r.filter(({
      value: r
    }) => m(e, t).includes(r)).map(({
      label: e
    }) => e))].join(" "), v).includes(N)));
    let j = C.slice(0, A);
    return <div className={(0, r.q)(c.d, c.D)}><div className={(0, r.q)(c.y, c.x, c.A, "flex min-w-0 flex-col")}>{(u || p.length > 0) && <div className="mb-5 flex flex-wrap items-end gap-4">{u && <a.U id={`${y}-search`} type="search" label={g(d.search)} value={b} clearLabel={g(d.clearSearch)} className="min-w-0 basis-full @md:grow @md:basis-64" onChange={e => {
            x(e);
            L(h);
          }} />}{p.length > 0 && <div className="flex max-w-full min-w-0 flex-wrap items-end gap-4">{p.map(({
              field: e,
              label: r,
              allLabel: i,
              options: n
            }) => <s.f name={`${y}-${e}`} label={r} value={w.get(e) ?? ""} className="max-w-full min-w-0" options={[{
              id: "all",
              value: "",
              label: i ?? g(d.all)
            }, ...n.map(e => ({
              ...e,
              id: `option-${e.value}`
            }))]} onChange={({
              value: t
            }) => {
              E(r => new Map(r).set(e, t));
              L(h);
            }} key={e} />)}</div>}</div>}<p role="status" aria-live="polite" aria-atomic="true" className="text-caption text-primary-60">{g(d.results, {
            count: C.length
          })}</p>{C.length === 0 ? <p className="py-8 text-p2 text-primary-60">{g(e.length ? d.empty : d.noLinks)}</p> : <ul>{j.map((e, r) => <li ref={t => {
            if (t && S.current === e) {
              t.querySelector("a")?.focus();
              S.current = null;
            }
          }} key={`${e.href}-${r}`}><l.f headlineTag="span" titleSize="large" position={e.title} description={e.description ?? ""} url={e.href} /></li>)}</ul>}{j.length < C.length && <n.default className="mt-12 self-center" variant="accent-button" onClick={() => {
          S.current = C[A];
          L(e => e + h);
        }}>{g(d.loadMore)}</n.default>}</div></div>;
  }], 573575);
}, 338732, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(265552);
  var i = e.i(138914);
  var n = e.i(315048);
  var a = e.i(991733);
  var l = e.i(60240);
  var s = e.i(568584);
  var o = e.i(242808);
  var c = e.i(517172);
  var u = e.i(859589);
  var d = e.i(335186);
  var m = e.i(536081);
  var f = e.i(469352);
  var p = e.i(157997);
  function _Component4({
    name: e,
    title: t,
    submitButtonText: n,
    successMessage: g,
    successContent: v,
    hideSuccessBackground: y,
    showSubmitAgainButton: b,
    marketingOptInEnabled: x,
    formRules: w,
    formFields: E,
    halfWidthClassName: A,
    contentfulDebugAttributes: L,
    analyticsPayload: S,
    authorizeSubmission: N,
    onSubmitError: C,
    onValidatedSubmit: j,
    renderForm: k
  }) {
    let {
      formatMessage: M,
      locale: I
    } = (0, c.f)();
    let O = (0, a.Y)();
    let T = (0, m.f)();
    let _ = (0, i.useRef)(null);
    let R = (0, l.f)();
    let {
      resetFormFieldGroups: D,
      updateFormFieldsWithGroups: P
    } = (0, o.f)({
      formRef: _
    });
    let B = P(E);
    let {
      hideSubmit: q,
      resetConditionalFields: K,
      conditionalFields: F,
      visibleFields: H
    } = (0, s.f)((0, f.r)(I, [...B]), w);
    let z = (0, p.R)((0, u.J)(I));
    return k({
      contentfulDebugAttributes: L,
      forwardedFormRef: _,
      conditionalFields: F,
      hasMultiColumnPadding: true,
      fields: (0, i.useMemo)(() => {
        let e = H.map(e => "__typename" in e ? (0, f.c)({
          field: e,
          effectiveLocale: (0, u.J)(I),
          halfWidthClassName: A
        }) : e);
        if (x && !q) {
          return [...e, ...R];
        } else {
          return e;
        }
      }, [A, I, x, q, R, H]),
      hideSubmit: q,
      authorizeSubmission: N,
      onSubmitError: C,
      onValidatedSubmit: j,
      analyticsIdentifier: e,
      analyticsPayload: S,
      title: t,
      submitLabel: n ?? M({
        id: "LDJeAS",
        defaultMessage: [{
          type: 0,
          value: "Submit"
        }]
      }),
      successMessage: O?.successContent ?? v ?? (g ? (0, r.documentToReactComponents)(g, z) : M({
        id: "zBbQ3K",
        defaultMessage: [{
          type: 0,
          value: "Thank you for your submission."
        }]
      })),
      hideSuccessBackground: y,
      showSubmitAgain: b,
      submitButtonVariant: "accent-button",
      formContainerClasses: "grid grid-cols-2 gap-x-6 gap-y-5",
      onReset: () => {
        K();
        D();
      },
      onSubmitSuccess: e => {
        d.f.logFormConversionIfEligible({
          conversionEvent: T,
          identifiers: {
            email: e.Email,
            phone: e.Phone_Form_Fill__c
          }
        });
        O?.onSubmitSuccess();
      }
    });
  }
  e.s(["MarketoFormFields", 0, _Component4, "default", 0, function ({
    formNumber: e,
    FormComponent: _Component3 = n.default,
    ...i
  }) {
    return <_Component4 {...i} renderForm={i => <_Component3 {...i} formId={e} />} />;
  }]);
}, 204161, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(920129);
  var i = e.i(73304);
  var n = e.i(405565);
  e.s(["default", 0, function ({
    id: e,
    ...a
  }) {
    let {
      isTocHeading: l
    } = (0, n.useTableOfContentsContext)();
    let s = (0, i.f)({
      tocId: e,
      enabled: !!e && l(e),
      articleHeadings: true
    });
    return <r.f {...a} id={e} ref={s} data-article-heading="" />;
  }]);
}, 313022, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(138914);
  var i = e.i(610963);
  var n = e.i(814062);
  var a = e.i(315048);
  var l = e.i(338732);
  var s = e.i(48336);
  function _Component5({
    fields: e,
    forwardedFormRef: a,
    conditionalFields: l,
    formContainerClasses: c,
    onChange: u,
    hideSubmit: d,
    submitLabel: m,
    submitButtonVariant: f = "accent-button"
  }) {
    let p = (0, r.useRef)(null);
    let h = a ?? p;
    let g = (0, r.useRef)(null);
    let {
      validationState: v,
      handleFormChange: y,
      handleFormBlur: b
    } = (0, s.f)({
      formRef: h,
      fields: e
    });
    return <div className="@container w-full"><form ref={h} className={c} method="dialog" onSubmit={e => e.preventDefault()} onChange={e => {
        y(e);
        u?.(e);
      }} onBlur={b}><n.f conditionalFields={l} fields={e} validationState={v} formRef={h} fileInputRef={g} />{!d && <i.default type="button" variant={f} className="col-span-full w-fit" disabled={true}>{m}</i.default>}</form></div>;
  }
  e.s(["default", 0, function ({
    fields: e,
    rules: r,
    name: i,
    formId: n,
    submitLabel: s,
    successContent: c,
    labelledBy: u
  }) {
    let d = <l.MarketoFormFields name={i} formFields={e} formRules={r} halfWidthClassName="md:@min-[375px]:col-span-1" submitButtonText={s} successContent={c} showSubmitAgainButton={false} renderForm={e => n !== undefined ? <a.default {...e} formId={n} layout="full-grid" hasMultiColumnPadding={false} /> : <_Component5 {...e} />} />;
    if (u) {
      return <section aria-labelledby={u}>{d}</section>;
    } else {
      return d;
    }
  }]);
}, 520335, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(281045);
  var n = e.i(422333);
  var a = e.i(736850);
  function l(e) {
    let t = /^https:\/\/cdn\.openai\.com\/mdx-assets\/[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}\/[A-Za-z0-9][A-Za-z0-9_-]*\.[a-f0-9]{8}\.(?:png|jpe?g|webp)$/.exec(e);
    if (t?.[0] !== e) {
      throw Error("MDX media requires a page-scoped CDN raster image");
    }
  }
  e.s(["MdxImage", 0, function ({
    background: e,
    provider: s,
    ...o
  }) {
    let c = s === "next" ? (l(o.image.src), {
      loader: ({
        src: e,
        width: t,
        quality: r
      }) => {
        l(e);
        return `/_next/image?url=${encodeURIComponent(e)}&w=${t}&q=${r ?? a.DEFAULT_IMAGE_QUALITY}`;
      },
      unoptimized: false
    }) : {
      unoptimized: true
    };
    return <i.f {...o} {...(0, n.f)({
      ...o,
      className: (0, r.q)(o.className, {
        "bg-white-100": e === "white"
      }),
      contentType: o.image.contentType
    })} {...c} />;
  }], 520335);
}, 558902, e => {
  "use strict";

  var t = e.i(792082);
  e.s(["f", 0, ({
    icon: e,
    tooltip: r
  }) => <div className="grid grid-rows-[0fr] self-end transition-[grid-template-rows] delay-200 group-hover/prompt-card:grid-rows-[1fr] group-hover/prompt-card:delay-0 group-hover/prompt-card:duration-200 group-focus-visible/prompt-card:grid-rows-[1fr] group-focus-visible/prompt-card:delay-0 group-focus-visible/prompt-card:duration-200"><div className="min-h-0"><div className="group/action-icon relative mt-3 flex size-8 scale-90 items-center justify-center rounded-full bg-primary-100 opacity-0 transition-all delay-0 group-hover/prompt-card:scale-100 group-hover/prompt-card:opacity-100 group-hover/prompt-card:delay-200 group-hover/prompt-card:duration-200 group-focus-visible/prompt-card:scale-100 group-focus-visible/prompt-card:opacity-100 group-focus-visible/prompt-card:delay-200 group-focus-visible/prompt-card:duration-200">{e}{r && <span className="border-primary-outline bg-primary-6 text-default pointer-events-none absolute inset-e-0 bottom-full z-20 mb-2 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap opacity-0 shadow-lg backdrop-blur-xl transition-opacity group-hover/action-icon:opacity-100 group-focus-visible/prompt-card:opacity-100">{r}</span>}</div></div></div>]);
}, 260896, e => {
  "use strict";

  var t;
  var r;
  var i = e.i(792082);
  var n = e.i(7284);
  var a = e.i(138914);
  var l = e.i(610963);
  var s = e.i(453214);
  var o = e.i(757449);
  var c = e.i(901746);
  var u = e.i(131546);
  var d = e.i(138142);
  var m = e.i(517172);
  var f = e.i(347706);
  function p() {
    return (p = Object.assign.bind()).apply(null, arguments);
  }
  let _Component6 = function (e) {
    return a.createElement("svg", p({
      xmlns: "http://www.w3.org/2000/svg",
      width: 21,
      height: 21,
      fill: "none",
      viewBox: "0 0 21 21"
    }, e), t ||= a.createElement("path", {
      fill: "#000",
      d: "M14.25 11.75a1 1 0 1 1 0 2h-3a1 1 0 0 1 0-2zM6.235 6.893a1 1 0 0 1 1.372.342l1.5 2.5a1 1 0 0 1 0 1.03l-1.5 2.5a1 1 0 0 1-1.714-1.03l1.19-1.985-1.19-1.985a1 1 0 0 1 .342-1.372"
    }), r ||= a.createElement("path", {
      fill: "#000",
      d: "M7.555.191c1.85-.495 3.728 0 5.08 1.155a5.584 5.584 0 0 1 6.518 6.518 5.583 5.583 0 0 1-2.386 8.904 5.58 5.58 0 0 1-8.904 2.384 5.58 5.58 0 0 1-4.686-1.268l-.29-.27a5.58 5.58 0 0 1-1.541-4.978A5.58 5.58 0 0 1 .19 7.555l.117-.38A5.59 5.59 0 0 1 3.732 3.73 5.58 5.58 0 0 1 7.555.191m4.06 2.937a3.59 3.59 0 0 0-6.108 1.637 1 1 0 0 1-.741.74 3.592 3.592 0 0 0-1.638 6.11 1 1 0 0 1 .271 1.013A3.592 3.592 0 0 0 7.872 17.1l.137-.03a1 1 0 0 1 .876.301 3.59 3.59 0 0 0 6.107-1.637 1 1 0 0 1 .742-.74 3.59 3.59 0 0 0 1.638-6.11 1 1 0 0 1-.271-1.012 3.592 3.592 0 0 0-4.474-4.473 1 1 0 0 1-1.013-.271"
    }));
  };
  var g = e.i(558902);
  let _Component7 = () => <div className="flex items-center justify-center gap-3"><_Component6 width={24} height={24} aria-hidden="true" focusable="false" /><p className="text-p1">Codex</p></div>;
  e.s(["CodexPromptHeader", 0, _Component7, "default", 0, ({
    title: e,
    prompt: t,
    promptDisplay: r,
    promptQuery: p,
    attachmentFileNames: h,
    footnote: y,
    clickAction: b = "send",
    sendTarget: x = "chatgpt",
    hint: w,
    showCodexDownloadButton: E = false,
    showCodexHeader: A = false,
    variant: L = "regular",
    isCarouselItem: S = false,
    contentfulDebugAttributes: N
  }) => {
    let C;
    let j = (0, m.f)();
    let [k, M] = (0, a.useState)(false);
    let I = x === "codex";
    let O = p || t;
    let T = (0, a.useMemo)(() => {
      if (!O) {
        return;
      }
      let e = new URLSearchParams();
      if (x === "chatgpt-work") {
        e.set("surface", "work");
      } else if (x === "chatgpt" && w) {
        e.set("hints", w);
      }
      e.set("prompt", O);
      return `${x === "codex" ? "codex://new" : "https://chatgpt.com/"}?${e.toString()}`;
    }, [w, O, x]);
    let _ = L === "branded" || I ? undefined : N;
    (0, a.useEffect)(() => {
      if (!k) {
        return;
      }
      let e = setTimeout(() => {
        M(false);
      }, 2000);
      return () => clearTimeout(e);
    }, [k]);
    let R = b === "send" ? j.formatMessage({
      id: "2anWKT",
      defaultMessage: [{
        type: 0,
        value: "Send prompt"
      }]
    }) : j.formatMessage({
      id: "lvc3bw",
      defaultMessage: [{
        type: 0,
        value: "Copy prompt"
      }]
    });
    let D = (0, n.q)("group/prompt-card flex size-full flex-col rounded-md text-start transition-opacity duration-300", {
      [f.A]: !S && L !== "branded",
      "cursor-pointer": b !== "none"
    });
    let P = (0, n.q)("gap-4 p-4 flex flex-col", I ? "border-primary-12 bg-secondary-100 rounded-lg border shadow-[0_0_2px_0_rgba(0,0,0,0.05),0_4px_6px_0_rgba(0,0,0,0.02)]" : "bg-primary-4 rounded-lg");
    let B = (0, n.q)("flex w-full flex-col", {
      "gap-6": L !== "branded",
      "mx-auto w-full max-w-3/4 gap-8": L === "branded"
    });
    let q = (h || []).filter(Boolean);
    let K = b === "send" ? o.f : k ? c.f : u.f;
    let F = j.formatMessage({
      id: "RtjVqC",
      defaultMessage: [{
        type: 0,
        value: "Open in the Codex App"
      }]
    });
    let H = b === "send" || b === "copy" ? <g.f icon={<K {...b === "send" ? {
      viewBox: d.f.ArrowUp
    } : {}} className="text-secondary-100" width={12} height={undefined} style={{
      aspectRatio: b === "send" ? "12 / 16" : undefined
    }} />} tooltip={I && b === "send" ? F : undefined} /> : null;
    let z = <div className={P}>{e && <p className="text-p1 font-semibold text-pretty text-primary-100">{e}</p>}<p className="text-p2 whitespace-pre-line">{r ?? t}</p>{q.length > 0 && <div className="flex flex-wrap gap-2">{q.map((e, t) => <span className="rounded-full bg-primary-2 px-4 py-2 text-caption text-primary-60" key={`${e}-${t}`}>{e}</span>)}</div>}{y && <p className="text-2xs text-primary-60">{y}</p>}{H}</div>;
    C = b === "send" && T ? <s.default {..._} href={T} external={true} className={D} ariaLabel={R} target={x === "codex" ? "_self" : undefined}>{z}</s.default> : b === "copy" ? <button {..._} aria-label={R} className={D} onClick={() => {
      if (O) {
        navigator.clipboard.writeText(O);
        M(true);
      }
    }} type="button">{z}</button> : <div {..._} className={D}>{z}</div>;
    let $ = I ? <div {...L !== "branded" ? N : undefined} className={B}>{A && <_Component7 />}{C}{E && <div className="flex justify-center"><l.default variant={L === "branded" ? "accent-button" : "primary-button"} href="/codex-app/download" icon="arrow-down-open-base-download" iconPosition="right" analyticsAction="codex-prompt-card-download">{j.formatMessage({
            id: "nklhMn",
            defaultMessage: [{
              type: 0,
              value: "Download Codex App"
            }]
          })}</l.default></div>}</div> : C;
    if (L !== "branded") {
      return $;
    } else {
      return <div {...N} className={(0, n.q)("relative py-20", f.A)}><div className="absolute inset-0 overflow-hidden @md:rounded-lg"><img alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover object-[50%_30%]" src="https://cdn.openai.com/ctf-cdn/floral.jpg" /></div><div className="relative">{$}</div></div>;
    }
  }], 260896);
}, 64060, 876589, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(347706);
  e.s(["f", 0, function ({
    hostRef: e,
    canvasRef: n,
    artworkRef: a,
    sceneId: l,
    flushArticleTop: s,
    children: o,
    playbackControl: c,
    constrainHeight: u = false,
    fadeArtwork: d = true,
    background: m
  }) {
    return <section ref={e} className={(0, r.q)("group/animation-playback @container relative isolate grid aspect-320/153 min-h-110.5 w-full items-center overflow-clip max-[600px]:aspect-video max-[600px]:min-h-130", {
      "max-h-192": u,
      "in-[article]:-mt-[calc(var(--page-top-gap,0px)+(--spacing(10)))]": s
    })} style={{
      color: "#f5f6fb"
    }}><div ref={a} id={l} className="pointer-events-none absolute inset-0" aria-hidden="true" style={d ? {
        background: m,
        maskImage: "linear-gradient(to bottom, transparent, rgb(0 0 0 / 16%) 3%, rgb(0 0 0 / 52%) 7%, rgb(0 0 0 / 88%) 11%, #000 16%, #000 68%, rgb(0 0 0 / 88%) 75%, rgb(0 0 0 / 52%) 84%, rgb(0 0 0 / 16%) 92%, transparent)"
      } : {
        background: m
      }}>{n && <canvas ref={n} aria-hidden="true" className={(0, r.q)("pointer-events-none absolute inset-0 size-full", i.A)} />}</div>{o}<div className={(0, r.q)("absolute inset-e-4 top-4 z-30", i.A)} data-article-hero-copy-region="support">{c}</div></section>;
  }], 64060);
  e.s(["f", 0, function (e, t, r = 1, i = "offset") {
    let n = e < 600;
    let a = (i === "centered" ? Math.min(e * (n ? 0.42 : 0.4), t * (n ? 0.42 : 0.34), 240) : Math.min(e * 0.18, t * 0.14)) * r;
    return {
      x: i === "centered" ? n ? e - a / 3 : e / 2 : e * (n ? 0.72 : 0.46),
      y: t * (n ? 0.55 : 0.5),
      halfSize: a
    };
  }], 876589);
}, 471927, e => {
  "use strict";

  e.s(["f", 0, function (e, t, r, i = () => {}) {
    let n = document.createElement("div");
    Object.assign(n.style, {
      position: "absolute",
      inset: "0",
      pointerEvents: "none",
      maskSize: "100% 100%"
    });
    e.style.position = "absolute";
    e.style.left = e.style.top = "0";
    n.append(e);
    let a = false;
    let l = "";
    let s = 0;
    return {
      element: n,
      render(i, o, c, u, d, m) {
        if (a) {
          return;
        }
        let f = u * r * 2;
        n.style.opacity = String(d);
        if (m !== l) {
          n.style.maskImage = m;
          l = m;
        }
        e.style.transform = `translate(${o - f / 2}px, ${c - f / 2}px)`;
        if (f !== s) {
          e.style.width = e.style.height = `${f}px`;
          s = f;
        }
        t(i, u);
      },
      dispose() {
        if (!a) {
          a = true;
          n.remove();
          i();
        }
      }
    };
  }]);
}, 22545, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(138914);
  var n = e.i(552845);
  var a = e.i(49585);
  var l = e.i(184339);
  e.s(["StickyTableScrollable", 0, function ({
    children: e,
    className: s,
    ...o
  }) {
    let [c, u] = (0, i.useState)(null);
    let d = c === "fallback";
    let [m, f] = (0, a.f)({
      enabled: d
    });
    (0, i.useEffect)(() => {
      let e = f.current;
      if (!e || typeof ResizeObserver === "undefined") {
        return;
      }
      let t = typeof IntersectionObserver === "undefined" || window.CSS?.supports?.("(animation-timeline: --table-viewport) and (animation-range: exit-crossing 1px)") ? "overflow" : "fallback";
      let r = Array.from(e.querySelectorAll("table"));
      let i = new ResizeObserver(() => {
        u(e.scrollWidth > e.clientWidth ? t : "fits");
        let i = e.getBoundingClientRect().top;
        for (let e of r) {
          let t = e.tHead;
          if (!t) {
            continue;
          }
          let r = e.getBoundingClientRect();
          let n = t.getBoundingClientRect().height;
          e.style.setProperty("--table-header-height", `${n}px`);
          e.style.setProperty("--table-start", `${r.top - i}px`);
          e.style.setProperty("--table-travel", `${Math.max(0, r.height - n)}px`);
        }
      });
      i.observe(e);
      for (let t of r) {
        i.observe(t);
        if (t.tHead) {
          i.observe(t.tHead);
        }
      }
      return () => i.disconnect();
    }, [e, f]);
    (0, i.useEffect)(() => {
      let e = f.current;
      if (!e || !d || !m) {
        return;
      }
      let t = () => {
        let t = Number.parseFloat(getComputedStyle(e).scrollMarginTop);
        e.style.setProperty("--table-scroll-offset", `${t - e.getBoundingClientRect().top}px`);
      };
      t();
      window.addEventListener("scroll", t, {
        passive: true
      });
      window.addEventListener("resize", t);
      return () => {
        window.removeEventListener("scroll", t);
        window.removeEventListener("resize", t);
      };
    }, [m, d, f]);
    return <n.default {...o} ref={f} className={(0, r.q)(s, l.default.viewport, "scroll-mt-(--sticky-top,0px) [&_thead]:sticky [&_thead]:top-(--sticky-top,0px) [&_thead]:z-1", {
      [l.default.overflowing]: c === "overflow" || d,
      "overflow-visible mask-none": c === "fits"
    })}>{e}</n.default>;
  }]);
}, 184339, e => {
  e.v({
    overflowing: "IcERzq_overflowing",
    "pin-header": "IcERzq_pin-header",
    viewport: "IcERzq_viewport",
    withActions: "IcERzq_withActions"
  });
}, 400896, e => {
  e.v({
    countdown: "NIBANa_countdown",
    "tab-countdown": "NIBANa_tab-countdown"
  });
}, 272232, 646158, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(138914);
  var n = e.i(767698);
  var a = e.i(643331);
  var l = e.i(117522);
  e.s(["f", 0, 6000], 646158);
  var s = e.i(400896);
  let o = (0, i.forwardRef)(({
    id: e,
    icon: i,
    label: o,
    className: c,
    active: u,
    countdown: d,
    variant: m = "primary",
    analyticsIdentifier: f,
    preloadResources: p,
    deeplinkId: h,
    ...g
  }, v) => {
    let y = p && (() => {
      for (let {
        href: e,
        ...t
      } of p) {
        (0, n.preload)(e, {
          fetchPriority: "low",
          ...t
        });
      }
    });
    return <button ref={v} type="button" role="tab" onMouseEnter={y} onFocus={y} aria-selected={u} aria-controls={`${e}-panel`} id={e} className={(0, r.q)(["text-cta", "min-h-10", "inline-flex", "items-center", "justify-center", "gap-1", "px-4", "py-3", "rounded-full", "whitespace-nowrap", "transition-[background-color,color]", "ease-curve-d", "duration-medium"], c, {
      "relative isolate overflow-hidden": u && d,
      "hover:bg-primary-12": !u || m === "primary",
      "bg-primary-4": u && m === "primary",
      "bg-primary-100 text-secondary-100 hover:bg-primary-80": u && m === "accent"
    })} {...g}>{u && d ? <span aria-hidden={true} className={(0, r.q)(s.default.countdown, "absolute inset-0 -z-10", m === "accent" ? "bg-secondary-12" : "bg-primary-12")} style={{
        animationDuration: "6000ms",
        animationDelay: `${-d.elapsedMs}ms`,
        animationPlayState: d.running ? "running" : "paused"
      }} key={d.elapsedMs} /> : null}{(0, l.l)(i) ? <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center"><a.f icon={i} width={20} className="shrink-0" /></span> : null}<span>{o}</span></button>;
  });
  e.s(["f", 0, o], 272232);
}, 114926, e => {
  e.v({
    container: "_39j3JG_container",
    overflowing: "_39j3JG_overflowing",
    pill: "_39j3JG_pill",
    region: "_39j3JG_region",
    stickyContent: "_39j3JG_stickyContent"
  });
}, 742918, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(138914);
  var n = e.i(552845);
  var a = e.i(347706);
  var l = e.i(114926);
  let s = (0, i.forwardRef)(({
    ariaLabel: e,
    children: s,
    stickyStyle: o = "none"
  }, c) => {
    let u = o !== "none";
    let d = (0, i.useRef)(null);
    let m = (0, i.useRef)(null);
    let [f, p] = (0, i.useState)(false);
    (0, i.useLayoutEffect)(() => {
      if (!u) {
        return;
      }
      let e = d.current;
      let t = m.current;
      if (!e || !t || typeof ResizeObserver === "undefined") {
        return;
      }
      let r = 0;
      let i = 0;
      let n = new ResizeObserver(n => {
        for (let a of n) {
          if (a.target === e) {
            r = a.contentRect.width;
          }
          if (a.target === t) {
            i = a.borderBoxSize[0].inlineSize;
          }
        }
        p(i > r);
      });
      n.observe(e);
      n.observe(t, {
        box: "border-box"
      });
      return () => n.disconnect();
    }, [u]);
    let h = u ? <div ref={m} className={(0, r.q)("flex w-max items-center gap-2", l.default.stickyContent)}>{s}</div> : <div className={(0, r.q)(a.A, "mx-auto w-max")}><div className="relative flex items-center gap-2 rounded-full border border-primary-12 p-1">{s}</div></div>;
    let g = <n.default ref={c} tag="nav" role="tablist" aria-label={e} edgeGutter={u && !f ? "0px" : "var(--tabs-gutter)"} edgeFade={u && !f ? "0px" : "var(--tabs-fade)"} className={(0, r.q)({
      "scroll-mt-32 py-1": !u
    })}>{h}</n.default>;
    if (!u) {
      return <div className="@container w-full"><div className={(0, r.q)(a.d, l.default.container)}><div className={l.default.region}>{g}</div></div></div>;
    }
    let v = <div className={(0, r.q)(a.A, l.default.pill, l.default.region, {
      [l.default.overflowing]: f
    })}>{g}</div>;
    return <div className={(0, r.q)("@container sticky top-[calc(var(--sticky-top)+var(--tabs-sticky-gap))] z-10 flex h-(--tabs-sticky-h) w-full items-center", {
      "bg-secondary-100": o === "full-width"
    })}><div ref={d} className={(0, r.q)(a.d, l.default.container)}>{v}</div></div>;
  });
  e.s(["f", 0, s]);
}, 563091, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(226099);
  var i = e.i(7284);
  var n = e.i(138914);
  var a = e.i(536925);
  var l = e.i(742918);
  var s = e.i(49585);
  var o = e.i(330941);
  let c = {
    staged: true,
    defer: () => () => {}
  };
  function _Component8() {
    (0, o.g)(false);
    return null;
  }
  function _Component9({
    contentKey: e,
    prerenderPanels: r = [],
    children: a,
    onReadyChange: l
  }) {
    let m = (0, n.useContext)(o.b);
    let f = m?.defer;
    let p = m?.staged ?? false;
    let h = (0, n.useRef)(0);
    let [g, v] = (0, n.useState)(false);
    let [y, b] = (0, n.useState)(e);
    let x = (0, n.useRef)(a);
    let w = (0, n.useRef)(null);
    let E = (0, n.useRef)(null);
    let [A, L] = (0, s.f)({
      enabled: r.length > 0 && typeof IntersectionObserver !== "undefined",
      onlyOnce: true,
      rootMargin: "800px 0px"
    });
    let S = (0, n.useRef)([]);
    let N = e !== y;
    let C = (0, n.useCallback)(() => {
      h.current++;
      v(true);
      let e = f?.();
      return () => {
        if (--h.current == 0) {
          v(false);
        }
        e?.();
      };
    }, [f]);
    let j = (0, n.useMemo)(() => ({
      defer: C,
      staged: true
    }), [C]);
    let k = (0, n.useMemo)(() => l && !N ? {
      defer: C,
      staged: p
    } : m, [C, l, p, m, N]);
    (0, n.useLayoutEffect)(() => {
      if (!N) {
        x.current = a;
      }
    }, [a, N]);
    (0, n.useLayoutEffect)(() => {
      if (!N || g || h.current > 0) {
        return;
      }
      let t = L.current;
      let r = w.current;
      let i = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      E.current = !p && !i && t && r && typeof t.animate == "function" ? function (e, t) {
        let r = e.offsetHeight;
        let i = t.offsetHeight;
        if (r === i) {
          return null;
        }
        let [n, a] = t.querySelectorAll("[data-tabs-frame-content]");
        let l = n?.parentElement;
        if (l && !a && l.offsetHeight === i && l.closest("[role=\"tabpanel\"]") === t.firstElementChild) {
          return {
            from: r,
            to: i,
            frame: l,
            content: n,
            contentHeight: n.offsetHeight
          };
        } else {
          return {
            from: r,
            to: i,
            frame: null,
            content: t,
            contentHeight: i
          };
        }
      }(t, r) : null;
      x.current = a;
      b(e);
    }, [a, e, p, L, N, g]);
    (0, n.useLayoutEffect)(() => {
      let e = L.current;
      let t = w.current;
      let r = E.current;
      E.current = null;
      let i = window.matchMedia?.("(prefers-reduced-motion: reduce)");
      if (!e || !t || !r || p || i?.matches || typeof e.animate != "function") {
        return;
      }
      let {
        from: n,
        to: a,
        frame: l,
        content: s,
        contentHeight: o
      } = r;
      let c = l ? {
        overflow: "clip"
      } : {
        clipPath: n < a ? "inset(-100vmax -100vmax 0)" : "none"
      };
      let u = (l ?? e).animate([{
        height: `${n}px`,
        ...c
      }, {
        height: `${a}px`,
        ...c
      }], {
        duration: 240,
        easing: "cubic-bezier(0.2, 0, 0, 1)"
      });
      S.current = [u];
      let d = () => u.cancel();
      if (i?.addEventListener) {
        i.addEventListener("change", d);
      } else {
        i?.addListener(d);
      }
      let m = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(([e]) => {
        if (e && Math.round(e.borderBoxSize[0]?.blockSize ?? e.contentRect.height) !== o) {
          d();
        }
      });
      m?.observe(s, {
        box: "border-box"
      });
      return () => {
        d();
        S.current = [];
        m?.disconnect();
        if (i?.removeEventListener) {
          i.removeEventListener("change", d);
        } else {
          i?.removeListener(d);
        }
      };
    }, [p, y, L]);
    (0, n.useLayoutEffect)(() => {
      if (!l || (l(e, false), N || g || h.current > 0)) {
        return;
      }
      let t = false;
      let r = requestAnimationFrame(() => {
        Promise.allSettled(S.current.map(e => e.finished)).then(() => {
          if (!t) {
            l(e, true);
          }
        });
      });
      return () => {
        t = true;
        cancelAnimationFrame(r);
      };
    }, [e, l, N, g]);
    let M = new Map();
    if (A) {
      for (let {
        key: e,
        content: t
      } of r) {
        M.set(e, t);
      }
    }
    M.set(y, N ? x.current : a);
    if (N) {
      M.set(e, a);
    }
    return <div ref={L} aria-busy={N} className="relative min-w-0">{Array.from(M, ([r, a]) => {
        let l = r !== y;
        let s = l && r !== e;
        return <o.b.Provider value={s ? c : l ? j : k} key={r}><div ref={r === e ? w : undefined} inert={l || undefined} className={(0, i.q)("flow-root min-w-0", {
            "invisible absolute top-0 w-full": l,
            "h-full overflow-clip": s
          })}><n.Suspense fallback={<_Component8 />}>{a}</n.Suspense></div></o.b.Provider>;
      })}</div>;
  }
  var m = e.i(517172);
  var f = e.i(278328);
  var p = e.i(669848);
  var h = e.i(272232);
  var g = e.i(646158);
  function v(e, t, r) {
    let i;
    let n;
    let a;
    i = e.querySelector("[role='tab']");
    n = i?.parentElement;
    a = e.querySelector("[role='tabpanel']:not([inert], [inert] *)");
    let l = [n, a?.querySelector("[data-tabs-autoplay-content]:not([inert], [inert] *)") ?? a].filter(e => e != null);
    if (!l.length) {
      return false;
    }
    let s = l.map(e => e.getBoundingClientRect());
    let o = Math.min(...s.map(e => e.left));
    let c = Math.max(...s.map(e => e.right));
    let u = Math.min(...s.map(e => e.top));
    let d = Math.max(...s.map(e => e.bottom));
    return t >= o && t <= c && r >= u && r <= d;
  }
  let y = e => e.analyticsIdentifier ?? e.deeplinkId ?? e.id;
  e.s(["default", 0, ({
    activeTab: e,
    autoplay: s = false,
    eyebrow: c,
    header: u,
    id: b,
    onChange: x,
    stickyStyle: w = "none",
    tabs: E,
    variant: A = "primary",
    contentfulDebugAttributes: L
  }) => {
    let S = (0, m.f)();
    let N = (0, f.k)();
    let C = (0, n.useContext)(o.b);
    let j = (0, n.useRef)(null);
    let k = (0, n.useRef)(null);
    let M = (0, n.useRef)(null);
    let I = (0, n.useRef)([]);
    let O = (0, n.useRef)(new Set());
    let T = (0, n.useRef)(false);
    let {
      isIntersecting: _,
      ref: R
    } = (0, a.A)({
      threshold: 0.5
    });
    let [D, P] = (0, n.useState)(e ?? 0);
    let B = w !== "none";
    let q = s && E.length > 1;
    let K = E[D]?.id ?? "empty";
    let F = (0, n.useRef)(null);
    let H = (0, n.useRef)(false);
    let [z, $] = (0, n.useState)({
      key: "",
      ready: false
    });
    let {
      isIntersecting: U,
      ref: G
    } = (0, a.A)({
      threshold: 0.25
    });
    let V = (0, n.useMemo)(() => (0, r.Q)(F, G), [G]);
    let W = (0, n.useCallback)((e, t) => {
      $(r => r.key === e && r.ready === t ? r : {
        key: e,
        ready: t
      });
    }, []);
    let Y = (0, n.useCallback)(() => {
      let e = (D + 1) % E.length;
      H.current = true;
      P(e);
      x?.(e);
    }, [D, x, E.length]);
    let J = !C?.staged && z.key === K && z.ready;
    let Q = function ({
      enabled: e,
      contentKey: t,
      ready: r,
      inView: i,
      hoverTarget: a,
      onAdvance: l
    }) {
      let [s, o] = (0, n.useState)(false);
      let [c, u] = (0, n.useState)(false);
      let [d, m] = (0, n.useState)(false);
      let [f, p] = (0, n.useState)(true);
      let [h, y] = (0, n.useState)(false);
      let b = e && d && !f && !s;
      let [x, w] = (0, n.useState)({
        contentKey: t,
        ms: 0
      });
      let E = (0, n.useRef)({
        contentKey: t,
        ms: 0
      });
      let A = (0, n.useRef)(true);
      let L = (0, n.useRef)(null);
      let S = (0, n.useCallback)(() => o(true), []);
      let N = (0, n.useCallback)(() => {
        if (A.current) {
          o(true);
        }
      }, []);
      (0, n.useEffect)(() => {
        if (!e) {
          return;
        }
        let t = window.matchMedia("(prefers-reduced-motion: reduce)");
        let r = window.matchMedia("(hover: hover) and (pointer: fine)");
        let i = () => p(t.matches);
        let n = () => m(r.matches);
        let a = () => y(!document.hidden);
        i();
        n();
        a();
        t.addEventListener?.("change", i);
        r.addEventListener?.("change", n);
        document.addEventListener("visibilitychange", a);
        return () => {
          t.removeEventListener?.("change", i);
          r.removeEventListener?.("change", n);
          document.removeEventListener("visibilitychange", a);
        };
      }, [e]);
      (0, n.useEffect)(() => {
        if (!e) {
          return;
        }
        let t = () => {
          A.current = true;
        };
        let r = () => {
          A.current = false;
        };
        window.addEventListener("keydown", t, true);
        window.addEventListener("pointerdown", r, true);
        return () => {
          window.removeEventListener("keydown", t, true);
          window.removeEventListener("pointerdown", r, true);
        };
      }, [e]);
      (0, n.useEffect)(() => {
        let t = a.current;
        if (!e || s || !t) {
          return;
        }
        let r = e => {
          L.current = {
            x: e.clientX,
            y: e.clientY
          };
          if (b) {
            u(v(t, e.clientX, e.clientY));
          }
        };
        let i = () => {
          L.current = null;
          u(false);
        };
        if (b && L.current) {
          u(v(t, L.current.x, L.current.y));
        }
        t.addEventListener("mousemove", r);
        t.addEventListener("mouseleave", i);
        return () => {
          t.removeEventListener("mousemove", r);
          t.removeEventListener("mouseleave", i);
        };
      }, [b, t, e, a, r, s]);
      let C = b && r && i && h && !c;
      (0, n.useEffect)(() => {
        if (!e || E.current.contentKey !== t) {
          E.current = {
            contentKey: t,
            ms: 0
          };
        }
        let r = E.current;
        w({
          contentKey: t,
          ms: r.ms
        });
        if (!C) {
          return;
        }
        let i = performance.now();
        let n = window.setTimeout(l, Math.max(0, g.f - r.ms));
        return () => {
          window.clearTimeout(n);
          r.ms = Math.min(g.f, r.ms + performance.now() - i);
        };
      }, [t, e, l, C]);
      return {
        elapsedMs: x.contentKey === t ? x.ms : 0,
        running: C,
        stop: S,
        stopForKeyboardFocus: N
      };
    }({
      enabled: q,
      contentKey: K,
      ready: J,
      inView: U,
      hoverTarget: F,
      onAdvance: Y
    });
    let X = Q.stop;
    let Z = (0, n.useCallback)((e, t = false) => {
      let r = j.current;
      let i = I.current[e];
      if (!r || !i || r.scrollWidth <= r.clientWidth) {
        return;
      }
      let n = r.getBoundingClientRect();
      let a = i.getBoundingClientRect();
      let l = getComputedStyle(r);
      let s = n.left + (Number.parseFloat(l.scrollPaddingLeft) || 0);
      let o = n.right - (Number.parseFloat(l.scrollPaddingRight) || 0);
      let c = t && window.matchMedia("(width < 48rem)").matches;
      let u = l.direction === "rtl";
      let d = c ? u ? a.right - o : a.left - s : a.left < s ? a.left - s : Math.max(0, a.right - o);
      let m = r.scrollWidth - r.clientWidth;
      let f = Math.max(u ? -m : 0, Math.min(u ? 0 : m, r.scrollLeft + d));
      if (c || d) {
        r.scrollTo({
          left: f,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
        });
      }
    }, []);
    (0, n.useLayoutEffect)(() => {
      if (H.current) {
        H.current = false;
        Z(D);
      }
    }, [D, Z]);
    let ee = (0, n.useMemo)(() => E.some(e => !!e.content), [E]);
    (0, n.useEffect)(() => {
      let e;
      let t = N.substring(1);
      let r = E.findIndex(e => e.deeplinkId === t);
      if (r >= 0) {
        X();
        P(r);
        if (T.current) {
          T.current = false;
          return;
        }
        let e = B ? k.current : j.current;
        e?.scrollIntoView();
        return;
      }
      try {
        e = decodeURIComponent(t);
      } catch {
        return;
      }
      let i = E.findIndex(t => t.contentAnchorIds?.includes(e));
      let n = M.current;
      if (i < 0 || !n) {
        return;
      }
      let a = {
        behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
      };
      let l = document.getElementById(e);
      if (l && !l.closest("[inert]")) {
        if (n.contains(l)) {
          X();
          let e = Array.from(n.querySelectorAll("[role=\"tabpanel\"]")).find(e => e.contains(l));
          let t = E.findIndex(t => `${t.id}-panel` === e?.id);
          if (t >= 0) {
            P(t);
          }
          l.scrollIntoView(a);
        }
        return;
      }
      X();
      P(i);
      let s = () => {
        let t = document.getElementById(e);
        if (!!t && !!n.contains(t) && !t.closest("[inert]")) {
          o.disconnect();
          t.scrollIntoView(a);
        }
      };
      let o = new MutationObserver(s);
      o.observe(n, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["inert", "id"]
      });
      s();
      return () => o.disconnect();
    }, [N, B, X, E]);
    let et = (0, n.useCallback)((e, t, r) => () => {
      X();
      Z(e, true);
      if (r) {
        let e = `#${r}`;
        if (window.location.hash !== e) {
          T.current = true;
          history.pushState(null, "", e);
        }
      } else if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      P(e);
      x?.(e);
      if (B && e !== D) {
        k.current?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      }
      p.f.logTabChanged({
        metadata: {
          index: String(e)
        },
        identifier: t
      });
    }, [D, B, x, Z, X]);
    (0, n.useEffect)(() => {
      P(t => e !== undefined && e !== t ? e : t);
    }, [e]);
    (0, n.useEffect)(() => {
      let e = E[D];
      if (!_ || !e || q && (!U || !J)) {
        return;
      }
      let t = y(e);
      if (!O.current.has(t)) {
        O.current.add(t);
        p.f.logComponentVisibilityChanged({
          analyticsAction: t,
          metadata: {
            visible: "true",
            trigger: "auto",
            variant: "tab-panel"
          }
        });
      }
    }, [D, q, _, J, U, E]);
    let er = S.formatMessage({
      id: "Nf5Kj7",
      defaultMessage: [{
        type: 0,
        value: "Tabs"
      }]
    });
    let ei = E.map((e, r) => {
      let {
        id: n,
        label: a,
        deeplinkId: l,
        icon: s
      } = e;
      return <h.f id={n} icon={s} preloadResources={e.preloadResources} label={a} onClick={et(r, y(e), l)} className={(0, i.q)(B && "h-7! min-h-auto! px-2! py-0! md:h-auto! md:min-h-10! md:px-4! md:py-3!")} ref={e => {
        if (e) {
          I.current[r] = e;
        }
      }} active={D === r} countdown={q ? Q : undefined} variant={A} key={n} />;
    });
    let en = <l.f ref={(0, r.Q)(j, R)} ariaLabel={er} stickyStyle={w}>{ei}</l.f>;
    let ea = e => <div id={`${e.id}-panel`} role="tabpanel" aria-labelledby={e.id} className={(0, i.q)({
      "[--spacing-header-h:calc(var(--sticky-top)+var(--tabs-sticky-gap)+var(--tabs-sticky-h)+var(--tabs-sticky-stack-gap))]": B
    })} key={e.id}>{e.content}</div>;
    let el = ee ? <div ref={M}><_Component9 contentKey={K} prerenderPanels={E.filter(e => e.prerender).map(e => ({
        key: e.id,
        content: ea(e)
      }))} onReadyChange={q ? W : undefined}>{E[D] && ea(E[D])}</_Component9></div> : null;
    let es = B ? <div ref={k} className={(0, i.q)("flex scroll-mt-[calc(var(--sticky-top)+var(--tabs-sticky-gap))] flex-col gap-(--tabs-content-gap) [--tabs-content-gap:--spacing(8)]", "[--tabs-sticky-h:2.875rem] md:[--tabs-sticky-h:3.625rem]", {
      "[--tabs-sticky-gap:--spacing(4)] [--tabs-sticky-stack-gap:var(--tabs-content-gap)] md:[--tabs-sticky-gap:--spacing(6)]": w === "pill",
      "[--tabs-sticky-gap:0px] [--tabs-sticky-stack-gap:0px]": w === "full-width"
    })}>{en}{el}</div> : en;
    return <div {...L} id={b} ref={q ? V : undefined} className="flex flex-col gap-8" onFocusCapture={q ? Q.stopForKeyboardFocus : undefined} onKeyDown={e => {
      if (q) {
        X();
      }
      if (!(e.target instanceof HTMLButtonElement) || e.target.getAttribute("role") !== "tab") {
        return;
      }
      let t = I.current.indexOf(e.target);
      if (t < 0) {
        return;
      }
      let r = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1;
      let i = e.key === "Home" ? 0 : e.key === "End" ? E.length - 1 : e.key === "ArrowRight" ? (t + r + E.length) % E.length : e.key === "ArrowLeft" ? (t - r + E.length) % E.length : null;
      if (i !== null) {
        e.preventDefault();
        I.current[i]?.click();
        I.current[i]?.focus({
          preventScroll: true
        });
      }
    }}>{u}{c ? <div className="flex flex-col gap-6"><p className="text-center text-meta text-primary-100">{c}</p>{es}</div> : es}{!B && el}</div>;
  }], 563091);
}, 237454, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(555771);
  var i = e.i(7284);
  var n = e.i(138914);
  var a = e.i(536925);
  var l = e.i(278328);
  var s = e.i(25027);
  var o = e.i(517172);
  var c = e.i(669848);
  var u = e.i(365360);
  var d = e.i(347706);
  var m = e.i(385814);
  var f = e.i(352490);
  var p = e.i(374909);
  var h = e.i(317339);
  let g = "testimonial-carousel";
  let v = "border-primary-12 bg-secondary-100 dark:border-primary-4 dark:bg-tertiary-100 relative rounded-md border shadow-[0_18px_60px_rgb(0_0_0/0.08)]";
  let y = (e, t, r) => {
    let i = Math.max(t - r, 0);
    if (i === 0) {
      return 0;
    } else {
      return Math.min(Math.max(e - 2, 0), i);
    }
  };
  let b = (e, t, r) => Math.min(Math.max(e, t), r);
  let x = e => !!e.triggerLogo?.file?.url;
  let w = e => `url(${JSON.stringify((0, m.P)(e))})`;
  let E = {
    renderNode: {
      [r.BLOCKS.PARAGRAPH]: (e, r) => <t.Fragment>{r}</t.Fragment>
    }
  };
  let A = ({
    testimonial: e,
    isActive: r,
    isCarouselItem: n,
    showAttribution: a,
    className: l
  }) => {
    let s;
    let c;
    let d = (0, o.f)();
    let m = n && !r;
    let f = e.image ?? e.triggerLogo;
    return <figure aria-hidden={m || undefined} aria-live={n && r ? "polite" : undefined} inert={!!m || undefined} className={(0, i.q)("col-start-1 row-start-1 grid gap-5 self-start transition-[opacity,visibility] duration-short ease-in-out motion-reduce:transition-none", l, {
      "opacity-100": !m,
      "pointer-events-none invisible opacity-0": m
    })}>{f ? <div data-testid="testimonial-carousel-card-header" className={(0, i.q)("flex items-center justify-between gap-5", {
        "mb-10": n,
        "mb-4": !n
      })}><span role="img" aria-label={(s = e.imageAlt?.trim(), c = e.triggerLogoAlt?.trim(), s || c || e.triggerLabel)} className={(0, i.q)("ms-2", e.imageDisplay === "avatar" ? "block size-[4rem] rounded-full bg-cover bg-center bg-no-repeat" : "dark:brightness-0 dark:invert block h-8 w-32 max-w-full bg-contain bg-left bg-no-repeat md:w-48")} style={{
          backgroundImage: w(f.file.url)
        }} /></div> : null}<blockquote className="relative ms-[0.5em] text-h5 font-medium tracking-tight text-pretty text-primary-100">{e.removeQuotes ? null : <span className="absolute inset-s-[-0.5em] top-0">“</span>}{(0, u.W)(e.testimonial) ? (0, h.E)(e.testimonial, d, E) : e.testimonial}{e.removeQuotes ? null : "”"}</blockquote>{a && e.attribution ? <figcaption className="ms-[0.5em] text-meta text-primary-60">{(0, u.W)(e.attribution) ? (0, h.E)(e.attribution, d, E) : e.attribution}</figcaption> : null}</figure>;
  };
  let L = ({
    currentLabel: e,
    previousAriaLabel: r,
    nextAriaLabel: n,
    isPreviousDisabled: a,
    onPrevious: l,
    onNext: o
  }) => <div data-testid="testimonial-carousel-controls" className="flex shrink-0 items-center gap-3"><span className="text-meta text-primary-60">{e}</span><div className="flex"><s.default icon="arrow-left-lg" variant="icon-transparent-button" size={32} rounded="sm" className={(0, i.q)({
        "active:scale-95": !a
      })} variantClassName={(0, i.q)("focus:outline-primary-44", {
        "text-btn-media-label": a,
        "text-primary-60 hover:bg-primary-4 hover:[&>svg]:opacity-60": !a
      })} disabled={a} ariaLabel={r} onClick={l} /><s.default icon="arrow-right-lg" variant="icon-transparent-button" size={32} rounded="sm" className="-ms-1 active:scale-95" variantClassName="text-primary-60 hover:bg-primary-4 hover:[&>svg]:opacity-60 focus:outline-primary-44" ariaLabel={n} onClick={o} /></div></div>;
  let S = ({
    eyebrow: e,
    testimonials: r,
    contentfulDebugAttributes: s
  }) => {
    let u = (0, o.f)();
    let m = (0, f.f)(u.locale);
    let p = (0, n.useRef)(null);
    let h = (0, n.useRef)(null);
    let E = (0, n.useRef)(null);
    let [S, N] = (0, n.useState)(0);
    let [C, j] = (0, n.useState)(0);
    let k = r.length;
    let M = (0, a.T)("(min-width: 48rem)", {
      defaultValue: true,
      initializeWithValue: false
    });
    let I = k === 2 && M;
    (0, n.useEffect)(() => {
      if (I) {
        h.current = null;
        E.current = null;
        j(0);
        N(0);
      }
    }, [I]);
    let O = (0, n.useRef)(null);
    let T = (0, n.useCallback)(e => {
      if (!e.startsWith("#citation-top-")) {
        return;
      }
      let t = document.getElementById(e.slice(1));
      if (!t || !O.current?.contains(t)) {
        return;
      }
      let r = p.current;
      if (!I && r?.contains(t)) {
        let e = t.closest("figure");
        let i = e ? Array.from(r.querySelectorAll("figure")).indexOf(e) : -1;
        if (i >= 0) {
          h.current = null;
          E.current = i;
          j(i);
          N(i);
          r.scrollTo({
            left: r.clientWidth * i * (m === "rtl" ? -1 : 1),
            behavior: "instant"
          });
        }
      }
      let i = requestAnimationFrame(() => t.scrollIntoView({
        block: "start"
      }));
      return () => cancelAnimationFrame(i);
    }, [I, m]);
    (0, l.s)(T);
    let _ = k > 1;
    let R = b(C, 0, Math.max(k - 1, 0));
    let D = (0, n.useCallback)(() => {
      let e = p.current;
      if (!e) {
        return;
      }
      let t = e.clientWidth || 1;
      let r = b((m === "rtl" ? -e.scrollLeft : e.scrollLeft) / t, 0, k - 1);
      let i = b(Math.round(r), 0, Math.max(k - 1, 0));
      let n = E.current;
      N(r);
      if (n !== null) {
        if (Math.abs(r - n) < 0.01) {
          E.current = null;
        }
        return;
      }
      if (i !== R && h.current?.targetIndex !== i) {
        h.current = {
          targetIndex: i,
          trigger: "scroll"
        };
        j(i);
      }
    }, [R, m, k]);
    let P = (0, n.useCallback)(() => {
      E.current = null;
      if (h.current?.trigger !== "scroll") {
        h.current = null;
      }
    }, []);
    (0, n.useEffect)(() => {
      let t = h.current;
      if (_ && t !== null && t.targetIndex === R) {
        let r;
        c.f.logTabChanged({
          identifier: (r = e?.trim().toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replaceAll(/^-|-$/g, "")) ? `${g}-${r}` : g,
          metadata: {
            index: String(R),
            totalTabs: String(k),
            trigger: t?.trigger ?? "scroll"
          }
        });
        h.current = null;
      }
    }, [R, e, _, k]);
    if (!r[0]) {
      return null;
    }
    let B = _ && r.every(e => !x(e));
    let q = Math.min(k, 4);
    let K = k > q;
    let F = y(S, k, q);
    let H = y(R, k, q);
    let z = (S - F + 0.5) / q;
    let $ = {
      insetInlineStart: K ? `calc(${z * 100}% + ${(1 - z * 2) * 16}px)` : `${z * 100}%`
    };
    let U = `${k > 1 ? S * 100 / (k - 1) : 0}% 0`;
    let G = `${100 / k}% 100%`;
    let V = {
      transform: K ? `translate3d(-${F / k * 100}%, 0, 0)` : undefined,
      width: `${k / q * 100}%`
    };
    let W = {
      flex: `0 0 ${100 / k}%`
    };
    let Y = (e, t = "click") => {
      let r = (e + k) % k;
      let i = p.current;
      if (r !== R) {
        h.current = {
          targetIndex: r,
          trigger: t
        };
        j(r);
      }
      if (!i || i.clientWidth === 0) {
        E.current = null;
        N(r);
        return;
      }
      E.current = r;
      i.scrollTo({
        left: i.clientWidth * r * (m === "rtl" ? -1 : 1),
        behavior: "smooth"
      });
    };
    let J = e => {
      if (e !== -1 || R !== 0) {
        Y(R + e);
      }
    };
    let Q = (e, r, {
      isActive: i = r === R,
      isCarouselItem: n = _,
      showAttribution: a = !!e.attribution,
      className: l
    } = {}) => <A testimonial={e} isActive={i} isCarouselItem={n} showAttribution={a} className={l} key={`${e.triggerLabel}-${r}`} />;
    return <section ref={O} {...s} className={(0, i.q)(d.d, d.D, "multi-columns:flex multi-columns:px-0")}><div className={d.x}>{e ? <div className="mb-3 flex items-center"><p className="text-meta text-primary-60">{e}</p></div> : null}{I ? <div data-testid="testimonial-carousel-split-grid" className="grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-5 overflow-x-auto md:grid-flow-row md:grid-cols-2 md:overflow-visible">{r.map((e, r) => <div className={(0, i.q)(v, "snap-start")} key={`${e.triggerLabel}-${r}`}><div className="px-6 py-8">{Q(e, r, {
                className: "h-full",
                isActive: true,
                isCarouselItem: false,
                showAttribution: true
              })}</div></div>)}</div> : <div data-testid="testimonial-carousel-carousel-view">{_ ? <div className="mb-3 flex justify-end"><L currentLabel={u.formatMessage({
              id: "FrbOL9",
              defaultMessage: [{
                type: 1,
                value: "current"
              }, {
                type: 0,
                value: " of "
              }, {
                type: 1,
                value: "total"
              }]
            }, {
              current: R + 1,
              total: r.length
            })} previousAriaLabel={u.formatMessage({
              id: "gp5L2/",
              defaultMessage: [{
                type: 0,
                value: "Previous testimonial"
              }]
            })} nextAriaLabel={u.formatMessage({
              id: "Xdx00Y",
              defaultMessage: [{
                type: 0,
                value: "Next testimonial"
              }]
            })} isPreviousDisabled={R === 0} onPrevious={() => J(-1)} onNext={() => J(1)} /></div> : null}<div className={(0, i.q)(v, "px-6 py-8")}><div ref={p} data-testid="testimonial-carousel-scroll-region" onScroll={D} onTouchStart={P} onWheel={P} className={(0, i.q)("no-scrollbar relative scroll-smooth", {
              "snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain": _,
              "overflow-visible": !_
            })}><div className="sticky inset-s-0 top-0 grid w-full">{r.map((e, t) => Q(e, t))}</div>{_ ? <div aria-hidden={true} className="flex h-0 w-full">{r.map((e, r) => <div className="h-px w-full shrink-0 snap-center snap-always" key={`${e.triggerLabel}-${r}-snap`} />)}</div> : null}</div>{_ ? <span aria-hidden={true} data-testid="testimonial-carousel-tail" className="border-primary-12 bg-secondary-100 dark:border-primary-4 dark:bg-tertiary-100 -translate-inline-1/2 pointer-events-none absolute bottom-[-0.4rem] z-1 hidden size-3 rotate-45 rounded-xs border-e border-b md:block" style={$} /> : null}</div>{_ ? <div className="relative mt-3 overflow-hidden" style={K ? {
            maskImage: "linear-gradient(to right, transparent 0, #000 16px, #000 calc(100% - 16px), transparent 100%)",
            maskRepeat: "no-repeat",
            maskSize: "100% 100%",
            paddingInline: "16px",
            WebkitMaskImage: "linear-gradient(to right, transparent 0, #000 16px, #000 calc(100% - 16px), transparent 100%)",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "100% 100%"
          } : undefined}>{B && <div aria-hidden={true} className="pointer-events-none absolute inset-0 z-1 hidden md:block" style={{
              paddingInline: K ? "16px" : undefined
            }}><ul className="flex" style={{
                ...V,
                maskImage: "linear-gradient(#000 0 0)",
                maskPosition: U,
                maskRepeat: "no-repeat",
                maskSize: G,
                WebkitMaskImage: "linear-gradient(#000 0 0)",
                WebkitMaskPosition: U,
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskSize: G
              }}>{r.map((e, r) => <li className="min-w-0 px-1" style={W} key={`${e.triggerLabel}-${r}-mask`}><div className="flex min-h-11 w-full items-center justify-center rounded-full p-2 text-center text-caption text-balance text-primary-100">{e.triggerLabel}</div></li>)}</ul></div>}<ul className="relative flex" style={V} aria-label={u.formatMessage({
              id: "eGFx5g",
              defaultMessage: [{
                type: 0,
                value: "Testimonials"
              }]
            })}>{r.map((e, r) => {
                let n = r === R;
                let a = r >= H && r < H + q;
                let l = x(e);
                return <li className={(0, i.q)("min-w-0 px-1", {
                  "flex justify-center": l
                })} style={W} key={`${e.triggerLabel}-${r}`}><button type="button" aria-current={n} aria-label={u.formatMessage({
                    id: "Hlj66U",
                    defaultMessage: [{
                      type: 0,
                      value: "Show testimonial from "
                    }, {
                      type: 1,
                      value: "name"
                    }]
                  }, {
                    name: e.triggerLabel
                  })} tabIndex={a ? undefined : -1} onClick={() => Y(r)} className={(0, i.q)("relative flex min-h-11 items-center justify-center bg-transparent p-2 text-center text-caption text-primary-60 transition-[background-color,color,opacity,transform] duration-short ease-curve-a focus-visible:z-1 focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-primary-44 active:scale-98", {
                    "w-full rounded-full": !l,
                    "w-fit max-w-full rounded-sm": l,
                    "hover:bg-primary-4": !l,
                    "text-primary-100 md:text-primary-60": n && B,
                    "text-primary-100": n && !B,
                    "opacity-60 hover:opacity-100": l && !n,
                    "opacity-100": l && n
                  })}>{x(e) && e.triggerLogo ? <t.Fragment><span aria-hidden={true} className="block h-8 w-44 max-w-full bg-contain bg-center bg-no-repeat md:h-10 dark:brightness-0 dark:invert" style={{
                        backgroundImage: w(e.triggerLogo.file.url)
                      }} /><span className="sr-only">{e.triggerLabel}</span></t.Fragment> : <span className="text-balance">{e.triggerLabel}</span>}</button></li>;
              })}</ul></div> : null}</div>}</div></section>;
  };
  e.s(["TestimonialCarouselView", 0, S, "default", 0, ({
    testimonials: e,
    ...r
  }) => {
    let i = (0, n.useMemo)(() => e?.flatMap((e, t) => {
      let r;
      let i;
      let n;
      let a;
      if ((0, u.W)(e.testimonial)) {
        return [{
          testimonial: e.testimonial,
          ...((0, u.W)(e.attribution) ? {
            attribution: e.attribution
          } : {}),
          removeQuotes: e.removeQuotes ?? false,
          ...(e.image ? {
            image: e.image
          } : {}),
          ...(e.imageAlt ? {
            imageAlt: e.imageAlt
          } : {}),
          imageDisplay: e.imageDisplay ?? "logo",
          triggerLabel: (r = e.triggerName?.trim(), i = e.attribution ? (0, u.P)(e.attribution).join(" ").replace(p.f.footnote, "").replaceAll(/\s+/g, " ").trim() : "", n = e.triggerLogo?.title?.trim(), a = e.image?.title?.trim(), r || i || n || a || `Testimonial ${t + 1}`),
          ...(e.triggerLogo ? {
            triggerLogo: e.triggerLogo
          } : {}),
          ...(e.triggerLogoAlt ? {
            triggerLogoAlt: e.triggerLogoAlt
          } : {})
        }];
      } else {
        return [];
      }
    }) ?? [], [e]);
    return <S {...r} testimonials={i} />;
  }]);
}, 991733, e => {
  "use strict";

  var t = e.i(138914);
  let r = (0, t.createContext)(null);
  e.s(["K", 0, r, "Y", 0, function () {
    return (0, t.useContext)(r);
  }]);
}, 406677, e => {
  e.v({
    seek: "IMtbta_seek"
  });
}, 174534, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(732790);
  var i = e.i(728260);
  var n = e.i(138914);
  function a() {
    return (a = Object.assign.bind()).apply(null, arguments);
  }
  let _Component0 = function (e) {
    return n.createElement("svg", a({
      xmlns: "http://www.w3.org/2000/svg",
      width: 16,
      height: 16,
      fill: "none",
      viewBox: "0 0 16 16"
    }, e), n.createElement("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M2 1.25c.192 0 .384.073.53.22l12 12a.75.75 0 1 1-1.06 1.06l-.809-.808c-.331.383-.82.615-1.334.615-.294 0-.596-.076-.88-.243L6.462 11.75h-2.13A2.083 2.083 0 0 1 2.25 9.667V6.333c0-.818.472-1.524 1.157-1.865L1.47 2.53A.75.75 0 0 1 2 1.25m9.207 11.55q.061.035.125.035a.25.25 0 0 0 .243-.2L4.69 5.75h-.356a.583.583 0 0 0-.583.583v3.334c0 .322.261.583.583.583h2.152c.253 0 .5.067.718.195z",
      clipRule: "evenodd",
      style: {
        fillOpacity: 1
      }
    }), n.createElement("path", {
      fill: "currentColor",
      d: "M11.329 1.662c.913 0 1.753.73 1.753 1.753v5.151a.75.75 0 0 1-1.5 0V3.415a.251.251 0 0 0-.377-.216L8.369 4.867a.75.75 0 1 1-.76-1.293l2.836-1.668a1.74 1.74 0 0 1 .884-.244",
      style: {
        fillOpacity: 1
      }
    }));
  };
  function s() {
    return (s = Object.assign.bind()).apply(null, arguments);
  }
  let _Component1 = function (e) {
    return n.createElement("svg", s({
      xmlns: "http://www.w3.org/2000/svg",
      width: 16,
      height: 16,
      fill: "none",
      viewBox: "0 0 16 16"
    }, e), n.createElement("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M6.515 1.934a1.38 1.38 0 0 1 .811-.263c.732 0 1.424.575 1.424 1.42v9.818a1.417 1.417 0 0 1-2.324 1.09l-2.698-2.25H2A1.75 1.75 0 0 1 .25 10V6c0-.966.784-1.75 1.75-1.75h1.729l2.698-2.248zM1.75 5.999v4c0 .138.112.25.25.25h1.759c.29 0 .572.09.808.254l.099.075 2.584 2.154V3.267L4.666 5.42a1.42 1.42 0 0 1-.907.328H2a.25.25 0 0 0-.25.25",
      clipRule: "evenodd",
      style: {
        fillOpacity: 1
      }
    }), n.createElement("path", {
      fill: "currentColor",
      d: "M13.667 3.917c.195 0 .39.076.537.227A5.52 5.52 0 0 1 15.75 8a5.52 5.52 0 0 1-1.545 3.856.749.749 0 0 1-1.288-.523c0-.188.07-.377.212-.522A4.02 4.02 0 0 0 14.249 8a4.02 4.02 0 0 0-1.121-2.811.75.75 0 0 1 .539-1.273m-2.877.912c.22 0 .436.095.584.278a4.6 4.6 0 0 1 1.044 2.893 4.6 4.6 0 0 1-1.044 2.895.748.748 0 0 1-1.333-.472.75.75 0 0 1 .167-.472 3.1 3.1 0 0 0 .71-1.95 3.1 3.1 0 0 0-.71-1.95.75.75 0 0 1 .582-1.221",
      style: {
        fillOpacity: 1
      }
    }));
  };
  var c = e.i(7284);
  var u = e.i(517172);
  var d = e.i(406677);
  let m = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-100";
  let f = "inline-grid min-h-11 min-w-0 grid-cols-1 cursor-pointer rounded-full font-medium leading-[1.2] tracking-normal wrap-anywhere forced-colors:border forced-colors:border-[ButtonText]";
  let p = "col-start-1 row-start-1 flex items-center justify-center aria-hidden:invisible";
  function _Component10({
    controls: e,
    labels: n,
    playing: a,
    loading: l,
    onTogglePlay: s
  }) {
    let o = a || l;
    return <button type="button" className={(0, c.q)(f, m, "bg-[#0c0c0c] px-3.5 text-white hover:bg-[#292929] dark:inset-ring dark:inset-ring-primary-44")} aria-controls={e} onClick={s}><span aria-hidden={o} className={(0, c.q)(p, "gap-1")}><i.f aria-hidden="true" className="size-4 shrink-0" />{n.play}</span><span aria-hidden={!o} className={(0, c.q)(p, "gap-1")}>{l ? <span aria-hidden="true" className="mx-0.5 size-3 shrink-0 rounded-full border border-current border-e-transparent motion-safe:animate-spin" /> : <r.f aria-hidden="true" className="size-4 shrink-0" />}{n.pause}</span></button>;
  }
  function g(e, t) {
    let r = (0, u.f)();
    let i = t < 2 ? e : Math.floor(e);
    return (0, n.useMemo)(() => {
      let e = (t < 2) * 2;
      function n(t) {
        let i = r.formatNumber(Math.floor(t / 60));
        let n = r.formatNumber(e ? t % 60 : Math.floor(t % 60), {
          minimumIntegerDigits: 2,
          minimumFractionDigits: e,
          maximumFractionDigits: e
        });
        return `${i}:${n}`;
      }
      return `${n(i)} / ${n(t)}`;
    }, [t, i, r]);
  }
  function _Component11({
    controls: e,
    time: r,
    duration: i,
    seekLabel: n,
    seekDirection: a,
    onSeek: l,
    className: s,
    step: o = 0.01,
    valueText: c
  }) {
    let d = (0, u.f)();
    return <input type="range" dir={a} className={s} min={0} max={i} step={o} value={r} aria-controls={e} aria-label={n} aria-valuetext={c ?? d.formatNumber(r, {
      style: "unit",
      unit: "second",
      unitDisplay: "long",
      maximumFractionDigits: 2
    })} onChange={e => l(e.currentTarget.valueAsNumber)} style={{
      "--progress": `${r / i * 100}%`
    }} />;
  }
  function _Component12({
    controls: e,
    labels: r,
    sound: i,
    onToggleSound: n
  }) {
    if (n) {
      return <button type="button" className={(0, c.q)(f, m, "bg-primary-4 px-4 text-primary-100 hover:bg-primary-12 @max-[336px]:w-11 @max-[336px]:p-0")} aria-label={r.sound} title={r.sound} aria-controls={e} aria-pressed={i} onClick={n}><span aria-hidden={i} className={(0, c.q)(p, "gap-2")}><_Component0 aria-hidden="true" className="size-4 shrink-0" /><span className="@max-[336px]:hidden">{r.off}</span></span><span aria-hidden={!i} className={(0, c.q)(p, "gap-2")}><_Component1 aria-hidden="true" className="size-4 shrink-0" /><span className="@max-[336px]:hidden">{r.on}</span></span></button>;
    } else {
      return null;
    }
  }
  e.s(["U", 0, _Component10, "m", 0, _Component11, "P", 0, _Component12, "V", 0, function ({
    controls: e,
    labels: r,
    playing: i,
    loading: n,
    onTogglePlay: a,
    time: l,
    duration: s,
    seekLabel: o,
    seekDirection: u,
    onSeek: f,
    sound: p,
    onToggleSound: b
  }) {
    let x = g(l, s);
    return <div className="flex min-w-0 items-center gap-3 p-(--av-inset) leading-[1.4] @max-[761px]:grid @max-[761px]:grid-cols-[minmax(0,auto)_1fr_minmax(0,auto)] @max-[481px]:gap-2"><_Component10 controls={e} labels={r} playing={i} loading={n} onTogglePlay={a} /><_Component11 controls={e} time={l} duration={s} seekDirection={u} seekLabel={o} onSeek={f} className={(0, c.q)(d.default.seek, m, "m-0 h-11 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent @max-[761px]:col-span-full @max-[761px]:row-start-2 @max-[761px]:w-full")} /><span className="text-center whitespace-nowrap text-primary-60 tabular-nums" dir="ltr" aria-hidden="true">{x}</span><_Component12 controls={e} labels={r} sound={p} onToggleSound={b} /></div>;
  }, "W", 0, g], 174534);
}, 245010, e => {
  e.v({
    clip: "jViMfq_clip",
    control: "jViMfq_control",
    divider: "jViMfq_divider",
    handle: "jViMfq_handle",
    marker: "jViMfq_marker",
    target: "jViMfq_target"
  });
}, 32461, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(138914);
  var n = e.i(154951);
  var a = e.i(174534);
  var l = e.i(77899);
  var s = e.i(536925);
  var o = e.i(54956);
  var c = e.i(122296);
  var u = e.i(517172);
  var d = e.i(245010);
  let m = [0, 50, 100];
  let f = [0, 33, 67, 100];
  function _Component13({
    label: e,
    offset: n,
    available: a
  }) {
    let l = (0, i.useRef)(null);
    let {
      width: o = 0
    } = (0, s.S)({
      ref: l
    });
    return <span ref={l} className={(0, r.q)("relative max-w-full px-1.5", {
      invisible: o > a
    })} style={{
      insetInlineStart: `${n}cqw`
    }}>{e}</span>;
  }
  let _Component14 = (0, i.memo)(function ({
    data: {
      scene: e,
      stages: n,
      dividers: a
    },
    frame: l,
    frameId: h,
    seen: g,
    sound: v
  }) {
    let y = n.length === 2 ? m : f;
    let [b, x] = (0, i.useState)(() => y.slice(1, -1));
    let {
      width: w = 0
    } = (0, s.S)({
      ref: l
    });
    let E = [0, ...b, 100];
    let A = n.map((e, t) => E[t + 1] - E[t]);
    let L = n.map((e, t) => (E[t] + E[t + 1] - y[t] - y[t + 1]) / 2);
    let S = (0, i.useRef)(null);
    let N = (0, u.f)();
    let C = N.formatList(A.map((e, t) => `${n[t]} ${N.formatNumber(e / 100, {
      style: "percent"
    })}`), {
      style: "narrow"
    });
    function j(e, t) {
      x(r => r[e] === t ? r : r.length === 1 ? [t] : e === 0 ? [t, Math.max(r[1], t)] : [Math.min(r[0], t), t]);
    }
    function k(e) {
      let t = S.current;
      if (t?.id !== e.pointerId) {
        return;
      }
      let r = e.clientX - t.x;
      if (!r) {
        j(t.index, t.position);
        return;
      }
      let i = r * (t.endEdge - t.startEdge) > 0;
      let n = i ? t.endEdge : t.startEdge;
      let a = !!i * 100 - t.position;
      let l = Math.min(1, Math.abs(r / (n - t.x)));
      j(t.index, t.position + a * l);
    }
    return <t.Fragment><div aria-hidden="true" className={(0, r.q)("@container grid items-center justify-items-center overflow-hidden py-3 text-center text-[13px] leading-tight font-medium text-balance select-none @max-[481px]:text-xs", n.length === 2 ? "grid-cols-2" : "grid-cols-[33%_34%_33%]")}>{n.map((e, r) => <_Component13 label={e} offset={L[r]} available={A[r] >= y[r + 1] - y[r] ? Infinity : w * A[r] / 100} key={r} />)}</div><div className="@container relative isolate aspect-video w-full overflow-hidden bg-[#141520]" id={h} ref={l} style={{
        "--av-scene-first": b[0],
        "--av-scene-second": b[1]
      }}>{e.clips.map((i, n) => <o.f className={(0, r.q)(d.default.clip, "pointer-events-none absolute inset-0 size-full object-cover")} data-slice={n} aria-label={i.description} playsInline={true} muted={!v || n !== e.clips.length - 1} preload="none" poster={g ? i.poster : undefined} key={i.src} />)}{b.map((e, i) => <div className={(0, r.q)(c.default.frame, d.default.control)} key={i}><div className={(0, r.q)(c.default.dragTarget, d.default.target)} onPointerDown={e => function (e, t) {
            if (S.current || !e.isPrimary || e.button !== 0) {
              return;
            }
            let r = l.current?.getBoundingClientRect();
            if (!r?.width) {
              return;
            }
            let i = e.currentTarget;
            e.preventDefault();
            i.setPointerCapture(e.pointerId);
            i.querySelector("input")?.focus({
              preventScroll: true
            });
            let n = i.matches(":dir(rtl)");
            S.current = {
              id: e.pointerId,
              index: t,
              x: e.clientX,
              position: b[t],
              startEdge: n ? r.right : r.left,
              endEdge: n ? r.left : r.right
            };
          }(e, i)} onPointerMove={k} onPointerUp={k} onLostPointerCapture={e => {
            if (S.current?.id === e.pointerId) {
              S.current = null;
            }
          }}><input type="range" className={(0, r.q)(c.default.slider, "pointer-events-none size-full")} min={0} max={100} step="any" value={e} aria-label={a[i]} aria-valuetext={C} onChange={e => j(i, e.currentTarget.valueAsNumber)} /></div><div aria-hidden="true" className={(0, r.q)(d.default.marker, "pointer-events-none absolute inset-y-0 w-0")}><div className={(0, r.q)(c.default.divider, d.default.divider)} /><span className={(0, r.q)(c.default.handle, d.default.handle)} dir="ltr" /></div></div>)}</div></t.Fragment>;
  });
  function _Component15({
    data: e
  }) {
    let {
      scene: s,
      labels: o
    } = e;
    let {
      clips: c,
      duration: u
    } = s;
    let [d, m] = (0, i.useState)(false);
    let f = !e.silent && d;
    let p = (0, i.useId)();
    let {
      visibilityRef: v,
      isVisible: y
    } = (0, n.f)();
    let [b, x] = (0, i.useState)(false);
    (0, i.useEffect)(() => {
      if (y) {
        x(true);
      }
    }, [y]);
    let {
      frame: w,
      status: E,
      time: A,
      toggle: L,
      seek: S
    } = function (e, t, r) {
      let n = (0, i.useRef)(null);
      let a = (0, i.useRef)([]);
      let l = (0, i.useRef)(null);
      let [s, o] = (0, i.useState)(0);
      let [c, u] = (0, i.useState)("paused");
      let d = c === "loading" || c === "playing";
      let m = (0, i.useCallback)((e = "paused") => {
        if (l.current) {
          o(l.current.stop());
          l.current = null;
        }
        u(e);
      }, []);
      function f(r, i) {
        let s = Array.from(n.current?.querySelectorAll("video") ?? []);
        if (s.length !== e.length) {
          return;
        }
        a.current = s;
        let [c, ...d] = s;
        let f = new AbortController();
        let {
          signal: p
        } = f;
        let h = null;
        let g = i;
        function v() {
          h = null;
          s.forEach(e => e.pause());
        }
        function y() {
          if (!r || h || p.aborted || s.some(e => e.seeking || e.readyState < HTMLMediaElement.HAVE_FUTURE_DATA)) {
            return;
          }
          let e = Promise.all(s.map(e => e.play()));
          h = e;
          e.then(() => {
            if (h === e) {
              u("playing");
            }
          }).catch(() => {
            if (h === e) {
              m("error");
            }
          });
        }
        function b(e) {
          if (h) {
            v();
          }
          g = e;
          o(e);
          for (let t of s) {
            if (t.currentTime !== e) {
              t.currentTime = e;
            }
          }
          y();
        }
        l.current = {
          seek: b,
          stop() {
            f.abort();
            if (h) {
              g = c.currentTime;
            }
            v();
            for (let e of d) {
              if (Math.abs(e.currentTime - g) > 0.015) {
                e.currentTime = g;
              }
            }
            return g;
          }
        };
        u(r ? "loading" : "paused");
        s.forEach((r, i) => {
          r.addEventListener("error", () => m("error"), {
            signal: p
          });
          r.addEventListener("canplay", y, {
            signal: p
          });
          r.addEventListener("seeked", y, {
            signal: p
          });
          r.addEventListener("waiting", () => {
            if (!!h && !r.seeking && !(r.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA)) {
              u("loading");
              b(r.currentTime);
            }
          }, {
            signal: p
          });
          r.addEventListener("ended", () => {
            if (r.ended && h) {
              m();
              o(t);
            }
          }, {
            signal: p
          });
          if (!r.hasAttribute("src") || r.error) {
            r.preload = "auto";
            r.src = e[i].src;
            r.load();
          }
        });
        c.addEventListener("timeupdate", () => {
          if (h && !c.paused && !c.seeking) {
            o(c.currentTime);
            for (let e of d) {
              if (!e.seeking && Math.abs(e.currentTime - c.currentTime) > 0.12) {
                e.currentTime = c.currentTime;
              }
            }
          }
        }, {
          signal: p
        });
        b(i);
      }
      (0, i.useEffect)(() => () => {
        l.current?.stop();
        l.current = null;
        a.current.forEach(e => {
          e.removeAttribute("src");
          e.load();
        });
      }, []);
      (0, i.useEffect)(() => {
        if (!r && l.current) {
          m();
        }
      }, [r, m]);
      return {
        frame: n,
        status: c,
        time: s,
        toggle: function () {
          m();
          if (!d) {
            f(true, s >= t ? 0 : s);
          }
        },
        seek: function (e) {
          if (d && e >= t) {
            m();
          }
          if (l.current) {
            l.current.seek(e);
          } else {
            f(false, e);
          }
        }
      };
    }(c, u, y);
    let N = Math.min(u, Math.round(A * 100) / 100);
    return <l.f label={s.label} caption={s.caption} visibilityRef={v}><_Component14 data={e} frame={w} frameId={p} seen={b} sound={f} /><a.V controls={p} labels={o} playing={E === "playing"} loading={E === "loading"} onTogglePlay={L} time={N} duration={u} seekLabel={o.seek} onSeek={S} sound={f} onToggleSound={e.silent ? undefined : () => m(e => !e)} /><div role="status" className={(0, r.q)({
        "px-(--av-inset) pb-(--av-inset) text-primary-60": E === "error",
        "sr-only": E !== "error"
      })}>{(E === "error" || E === "loading") && o[E]}</div></l.f>;
  }
  e.s(["default", 0, function ({
    data: e
  }) {
    let r = e?.scene;
    if (e?.labels && r && Number.isFinite(r.duration) && !(r.duration <= 0) && Array.isArray(r.clips) && (r.clips.length === 2 || r.clips.length === 3) && e.stages?.length === r.clips.length && e.dividers?.length === r.clips.length - 1 && r.clips.every(e => e?.src && e.poster)) {
      return <_Component15 data={e} key={r.clips.map(e => e.src).join("\n")} />;
    } else {
      return null;
    }
  }], 32461);
}, 77899, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(138914);
  var n = e.i(347706);
  e.s(["f", 0, function ({
    label: e,
    caption: a,
    children: l,
    visibilityRef: s,
    dir: o
  }) {
    let c = (0, i.useId)();
    return <figure className={(0, r.q)("@container relative mx-auto w-full max-w-[984px] min-w-0 p-[clamp(12px,2.5vw,24px)] text-start font-sans text-[14px] leading-normal tracking-normal wrap-anywhere text-primary-100 max-md:px-0", n.A)} ref={s} dir={o} aria-label={e} aria-describedby={c}><div className="overflow-hidden rounded-[12px] border border-primary-100/16 bg-background [--av-inset:16px] @max-[401px]:[--av-inset:12px]">{l}</div><figcaption id={c} className="mt-2.5 tracking-[-0.005em] text-primary-60 [font:inherit]">{a}</figcaption></figure>;
  }]);
}, 544584, e => {
  e.v({
    bounces: "OugMCq_bounces",
    commentary: "OugMCq_commentary",
    crowd: "OugMCq_crowd",
    dark: "OugMCq_dark",
    grunts: "OugMCq_grunts",
    hits: "OugMCq_hits",
    lane: "OugMCq_lane",
    light: "OugMCq_light",
    mark: "OugMCq_mark",
    preset: "OugMCq_preset",
    shoes: "OugMCq_shoes"
  });
}, 57325, (e, t, r) => {
  t.exports = [1220, 561, 1220, 515, 1222, 471, 1225, 422, 1227, 377, 1231, 337, 1233, 305, 1237, 270, 1238, 241, 1239, 215, 1241, 194, 1242, 175, 1243, 159, 1245, 147, 1246, 137, 1247, 131, 1247, 129, 1249, 129, 1249, 131, 1250, 138, 1251, 148, 1253, 160, 1253, 176, 1254, 196, 1255, 219, 1257, 243, 1258, 269, 1257, 301, 1258, 336, 1260, 366, 1261, 401, 1259, 423, 1202, 386, 1153, 355, 1109, 331, 1070, 315, 1037, 302, 1008, 295, 979, 292, 951, 292, 927, 292, 903, 296, 881, 302, 862, 310, 843, 318, 824, 326, 807, 338, 794, 334, 781, 330, 771, 306, 761, 286, 749, 265, 740, 246, 734, 227, 725, 216, 716, 206, 707, 195, 698, 185, 689, 174, 681, 168, 673, 163, 667, 160, 661, 157, 653, 156, 645, 156, 661, 143, 676, 137, 689, 134, 701, 133, 719, 135, 738, 136, 756, 138, 775, 139, 793, 146, 810, 155, 829, 166, 847, 179, 867, 194, 887, 210, 905, 229, 927, 254, 947, 278, 970, 308, 991, 342, 1017, 382, 1040, 421, 1064, 464, 1091, 515, 1117, 570, 1141, 625, 1164, 676, 1182, 667, 1201, 657, 1219, 647, 1237, 642, 1257, 639, 1277, 639, 1299, 642, 1320, 646, 1343, 654, 1366, 665, 1389, 680, 1413, 697, 1433, 715, 1388, 640, 1342, 568, 1301, 501, 1265, 444, 1233, 398, 1208, 362, 1187, 337, 1167, 316, 1151, 299, 1135, 287, 1123, 280, 1108, 274, 1098, 272, 1086, 272, 1075, 274, 1065, 277, 1055, 282, 1047, 287, 1040, 294, 1029, 304, 1025, 307, 1021, 287, 1017, 268, 1013, 252, 1009, 237, 1005, 222, 1006, 210, 1001, 200, 998, 191, 997, 185, 994, 180, 993, 177, 989, 175, 989, 174, 989, 174, 985, 176, 977, 177, 964, 179, 952, 183, 939, 193, 926, 203, 914, 213, 901, 223, 890, 239, 875, 258, 863, 280, 848, 307, 831, 339, 815, 374, 799, 411, 783, 453, 766, 499, 746, 549, 730, 602, 712, 658, 699, 655, 685, 649, 671, 644, 655, 644, 641, 647, 625, 653, 609, 663, 593, 676, 574, 693, 555, 716, 539, 742, 521, 767, 573, 686, 655, 588, 708, 521, 755, 469, 796, 423, 833, 384, 863, 356, 891, 331, 919, 314, 939, 302, 963, 290, 979, 285, 997, 280, 1011, 278, 1027, 278, 1039, 279, 1051, 283, 1063, 286, 1075, 293, 1084, 301, 1097, 312, 1105, 309, 1111, 287, 1117, 266, 1125, 245, 1129, 229, 1135, 213, 1142, 201, 1146, 190, 1150, 183, 1153, 176, 1158, 171, 1162, 167, 1165, 165, 1169, 162, 1174, 160, 1182, 163, 1190, 168, 1199, 178, 1208, 189, 1219, 204, 1231, 220, 1243, 239, 1255, 261, 1271, 286, 1285, 315, 1299, 345, 1314, 379, 1331, 420, 1351, 465, 1367, 506, 1382, 549, 1399, 600, 1416, 658, 1435, 700, 1449, 693, 1462, 687, 1477, 683, 1494, 684, 1511, 687, 1529, 694, 1549, 704, 1568, 720, 1588, 739, 1609, 762, 1629, 791, 1648, 820, 1581, 743, 1513, 667, 1446, 591, 1389, 531, 1336, 478, 1293, 435, 1251, 397, 1217, 367, 1187, 342, 1160, 325, 1135, 310, 1115, 299, 1097, 292, 1080, 288, 1063, 284, 1049, 282, 1037, 283, 1025, 285, 1013, 289, 1003, 292, 992, 298, 981, 305, 974, 313, 967, 296, 961, 277, 955, 259, 949, 241, 945, 225, 939, 213, 932, 201, 929, 193, 926, 184, 922, 178, 918, 173, 917, 169, 913, 167, 910, 165, 909, 165, 905, 166, 914, 164, 927, 168, 941, 176, 956, 188, 973, 200, 989, 218, 1007, 238, 1026, 262, 1047, 289, 1071, 320, 1095, 361, 1124, 407, 1152, 456, 1180, 504, 1211, 560, 1236, 616, 1265, 670, 1285, 695, 1308, 689, 1333, 689, 1357, 692, 1382, 695, 1408, 704, 1433, 716, 1462, 732, 1490, 752, 1520, 778, 1549, 808, 1577, 844, 1549, 806, 1447, 689, 1346, 598, 1274, 529, 1212, 476, 1153, 429, 1101, 392, 1057, 361, 1022, 338, 987, 319, 955, 304, 931, 294, 907, 288, 883, 284, 865, 281, 847, 281, 830, 282, 815, 287, 801, 291, 787, 296, 775, 302, 764, 311, 753, 320, 746, 304, 736, 283, 731, 263, 725, 242, 717, 225, 711, 211, 705, 198, 698, 187, 694, 177, 689, 171, 684, 165, 680, 161, 676, 158, 670, 155, 669, 155, 664, 163, 660, 175, 655, 190, 649, 212, 644, 233, 639, 261, 634, 292, 629, 327, 619, 372, 614, 413, 607, 459, 598, 508, 587, 563, 582, 619, 574, 686, 564, 694, 555, 694, 546, 697, 537, 703, 529, 715, 517, 731, 508, 751, 498, 774, 488, 805, 476, 840, 466, 877, 505, 792, 603, 666, 659, 588, 711, 523, 761, 470, 805, 425, 842, 386, 874, 359, 902, 339, 927, 322, 951, 309, 975, 298, 994, 292, 1011, 288, 1029, 286, 1045, 285, 1059, 287, 1075, 289, 1087, 294, 1101, 299, 1111, 305, 1121, 307, 1129, 284, 1136, 262, 1140, 244, 1149, 227, 1153, 213, 1160, 201, 1166, 191, 1172, 183, 1176, 177, 1180, 171, 1185, 168, 1188, 166, 1192, 164, 1195, 158, 1202, 157, 1212, 161, 1222, 168, 1233, 176, 1244, 188, 1258, 203, 1271, 220, 1283, 240, 1296, 261, 1311, 289, 1327, 321, 1346, 355, 1358, 391, 1375, 430, 1394, 479, 1411, 523, 1428, 570, 1448, 629, 1467, 688, 1485, 714, 1501, 705, 1517, 699, 1533, 696, 1549, 696, 1566, 701, 1585, 710, 1604, 722, 1622, 737, 1640, 754, 1660, 778, 1678, 806, 1695, 835, 1600, 748, 1504, 662, 1401, 584, 1319, 521, 1247, 472, 1180, 429, 1119, 392, 1073, 366, 1033, 346, 996, 330, 959, 318, 933, 308, 906, 302, 879, 298, 855, 297, 835, 297, 817, 299, 799, 303, 783, 308, 767, 313, 753, 321, 741, 330, 733, 308, 730, 285, 721, 265, 714, 244, 704, 227, 701, 212, 696, 200, 691, 188, 686, 178, 681, 170, 677, 164, 673, 160, 671, 157, 669, 154, 665, 153, 661, 153, 656, 155, 649, 162, 641, 173, 633, 187, 624, 206, 615, 227, 607, 251, 598, 280, 587, 314, 577, 349, 570, 385, 559, 427, 547, 477, 538, 524, 527, 578, 517, 633, 507, 681, 501, 678, 493, 674, 485, 675, 477, 680, 469, 690, 459, 704, 449, 721, 439, 744, 431, 770, 421, 798, 409, 838, 396, 882, 444, 817, 548, 681, 617, 596, 679, 527, 732, 469, 777, 422, 820, 385, 856, 355, 891, 331, 920, 313, 947, 300, 971, 288, 992, 280, 1011, 276, 1031, 272, 1047, 272, 1063, 272, 1080, 276, 1093, 280, 1105, 285, 1117, 291, 1129, 300, 1137, 298, 1141, 279, 1145, 261, 1151, 243, 1157, 228, 1160, 214, 1165, 202, 1167, 193, 1172, 186, 1174, 179, 1177, 174, 1181, 170, 1184, 169, 1185, 168, 1188, 169, 1183, 164, 1161, 162, 1142, 165, 1123, 167, 1104, 169, 1089, 177, 1070, 186, 1051, 197, 1031, 212, 1009, 230, 983, 252, 961, 275, 936, 299, 911, 329, 883, 361, 857, 396, 829, 433, 801, 474, 769, 519, 738, 568, 708, 615, 680, 657, 653, 669, 633, 657, 612, 651, 590, 645, 568, 639, 545, 640, 525, 642, 505, 649, 481, 658, 465, 668, 471, 653, 560, 578, 650, 503, 725, 446, 788, 403, 845, 368, 901, 337, 945, 316, 985, 301, 1024, 287, 1059, 276, 1092, 269, 1123, 264, 1150, 263, 1176, 262, 1201, 263, 1222, 267, 1243, 272, 1259, 279, 1277, 286, 1292, 286, 1307, 286, 1321, 285, 1331, 266, 1341, 249, 1353, 235, 1361, 223, 1373, 213, 1381, 207, 1389, 202, 1398, 199, 1405, 199, 1415, 199, 1423, 201, 1429, 206, 1438, 216, 1447, 224, 1455, 212, 1463, 199, 1469, 191, 1476, 185, 1482, 181, 1486, 179, 1492, 178, 1498, 179, 1503, 181, 1507, 183, 1513, 187, 1518, 192, 1521, 198, 1527, 192, 1531, 183, 1535, 177, 1539, 171, 1542, 168, 1546, 166, 1549, 165, 1553, 165, 1555, 165, 1558, 167, 1561, 169, 1564, 172, 1565, 177, 1568, 182, 1571, 189, 1573, 197, 1576, 201, 1578, 198, 1582, 197, 1585, 195, 1585, 195, 1585, 195, 1583, 195, 1581, 197, 1580, 199, 1578, 203, 1577, 205, 1576, 204, 1576, 204, 1574, 204, 1574, 205, 1574, 205, 1573, 205, 1573, 205, 1573, 205, 1573, 205, 1573, 205, 1574, 206, 1575, 205, 1577, 205, 1577, 205, 1577, 204, 1577, 204, 1578, 203, 1578, 203, 1578, 203, 1579, 203, 1580, 203, 1581, 203, 1581, 203];
}, 61109, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(138914);
  function i() {
    return (i = Object.assign.bind()).apply(null, arguments);
  }
  let n = function (e) {
    return r.createElement("svg", i({
      xmlns: "http://www.w3.org/2000/svg",
      width: 16,
      height: 16,
      fill: "none",
      viewBox: "0 0 16 16"
    }, e), r.createElement("path", {
      fill: "currentColor",
      d: "M8 1.417a6.57 6.57 0 0 1 5.083 2.4v-.678a.75.75 0 1 1 1.5 0v2.917a.75.75 0 0 1-.75.75h-2.592a.75.75 0 0 1 0-1.5h1.068a5.084 5.084 0 1 0 .649 3.824.75.75 0 1 1 1.462.332A6.584 6.584 0 1 1 8 1.416",
      style: {
        fillOpacity: 1
      }
    }));
  };
  var a = e.i(163607);
  function l() {
    return (l = Object.assign.bind()).apply(null, arguments);
  }
  let s = function (e) {
    return r.createElement("svg", l({
      xmlns: "http://www.w3.org/2000/svg",
      width: 16,
      height: 16,
      fill: "none",
      viewBox: "0 0 16 16"
    }, e), r.createElement("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M8 1.294c1.913 0 3.282 1.345 4.133 3.106.782 1.619 1.205 3.725 1.273 5.95a2.418 2.418 0 0 1-.74 4.718 2.418 2.418 0 0 1-.761-4.71c-.067-2.064-.46-3.936-1.122-5.305C10.05 3.536 9.086 2.794 8 2.794c-1.087 0-2.05.742-2.783 2.259-.661 1.37-1.056 3.24-1.123 5.305a2.418 2.418 0 0 1-.76 4.71 2.417 2.417 0 0 1-.74-4.717c.068-2.226.49-4.332 1.272-5.95.85-1.762 2.22-3.107 4.134-3.107M3.334 11.735a.917.917 0 1 0 0 1.835.917.917 0 0 0 0-1.835m9.332 0a.917.917 0 1 0 .001 1.835.917.917 0 0 0 0-1.835",
      clipRule: "evenodd",
      style: {
        fillOpacity: 1
      }
    }));
  };
  function o() {
    return (o = Object.assign.bind()).apply(null, arguments);
  }
  let c = function (e) {
    return r.createElement("svg", o({
      xmlns: "http://www.w3.org/2000/svg",
      width: 16,
      height: 16,
      fill: "none",
      viewBox: "0 0 16 16"
    }, e), r.createElement("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M1.136 1.137a.75.75 0 0 1 1.06 0l12.668 12.667a.75.75 0 0 1-1.06 1.06l-.176-.175a2.417 2.417 0 0 1-3.335-3.335L4.858 5.918c-.445 1.249-.71 2.782-.763 4.44a2.418 2.418 0 0 1-.76 4.71 2.417 2.417 0 0 1-.74-4.717c.063-2.064.432-4.024 1.108-5.588L1.136 2.197a.75.75 0 0 1 0-1.06m2.198 10.598a.917.917 0 1 0 0 1.835.917.917 0 0 0 0-1.835m8.097.757a.917.917 0 0 0 1.06 1.06z",
      clipRule: "evenodd",
      style: {
        fillOpacity: 1
      }
    }), r.createElement("path", {
      fill: "currentColor",
      d: "M8 1.294c1.67 0 2.936 1.032 3.79 2.466.851 1.428 1.362 3.348 1.547 5.414a.75.75 0 0 1-1.494.134c-.173-1.931-.644-3.61-1.341-4.78C9.807 3.362 8.957 2.793 8 2.793a2.35 2.35 0 0 0-1.461.512.75.75 0 0 1-.91-1.193A3.85 3.85 0 0 1 8 1.293",
      style: {
        fillOpacity: 1
      }
    }));
  };
  var u = e.i(728260);
  var d = e.i(7284);
  var m = e.i(54956);
  var f = e.i(517172);
  var p = e.i(352490);
  var h = e.i(174534);
  var g = e.i(77899);
  var v = e.i(57325);
  let y = v.default.length / 2 - 1;
  let b = e => [v.default[e * 2], v.default[e * 2 + 1]];
  let x = {
    yaw: 0.48,
    elevation: 0.64
  };
  let w = {
    yaw: 0,
    elevation: Math.PI / 2
  };
  let E = [31, 64, 103, 138, 170, 206, 237, 276, 305, 343, 369, 406, 437, 475, 504, 541, 573];
  let A = [46, 90, 124, 158, 191, 225, 260, 294, 328, 360, 391, 425, 459, 492, 526, 564, 595, 610, 623, 640, 650];
  let L = [0, ...E, ...A, y].sort((e, t) => e - t);
  let S = 614 / 1070;
  let N = 3264000 / 2770;
  let C = 1070 / 2770 / 11.885;
  let j = {
    yaw: 0,
    elevation: Math.asin(614 / 1070 * 10.97 * (1070 / 2770 / 11.885))
  };
  function k(e) {
    return {
      ...(e ?? j),
      video: +!e
    };
  }
  let M = (e, t, r) => e + (t - e) * r;
  function I(e) {
    let t = Math.max(0, Math.min(1, e));
    return t * t * (3 - t * 2);
  }
  function O(e) {
    let t = e === 0 ? 1.9 : e === E[0] ? 2.65 : +!!E.includes(e);
    return (1 / ((b(e)[1] - 255 + S * 850) / (S - t / 10.97)) - 1 / 850) / (1 / 1920 - 1 / 850);
  }
  let T = [];
  function _(e) {
    return T[e] ??= function (e) {
      let t = Math.max(1, L.findIndex(t => t >= e));
      let r = L[t - 1];
      let i = L[t];
      let n = (e - r) / (i - r);
      let a = O(r) * (1 - n) + O(i) * n;
      let l = 1 / ((1 - a) / 850 + a / 1920);
      let s = 10.97 / l;
      let [o, c] = b(e);
      return [(o - 960) * s, (a * 2 - 1) * 11.885, Math.max(0, (255 + S * (l - 850) - c) * s)];
    }(e);
  }
  function R(e, t, r, i, n) {
    e.beginPath();
    for (let [r, i] of t) {
      e.lineTo(r, i);
    }
    if (n) {
      e.closePath();
      e.fillStyle = n;
      e.fill();
    }
    e.strokeStyle = r;
    e.lineWidth = i;
    e.stroke();
  }
  let D = "#effca3";
  function P(e, t) {
    return t.map(([t, r]) => ({
      label: e,
      start: t,
      end: r
    }));
  }
  let B = {
    hits: P("hit", [[1.337, 1.432], [2.737, 2.825], [4.372, 4.467], [5.849, 5.946], [7.165, 7.311], [8.614, 8.712], [9.987, 10.078], [11.583, 11.667], [12.81, 12.916], [14.344, 14.471], [15.462, 15.55], [16.947, 17.032], [18.304, 18.402], [19.878, 19.971], [21.103, 21.198], [22.658, 22.762], [23.987, 24.086], [25.543, 25.605]]),
    bounces: P("bounce", [[2.017, 2.098], [3.803, 3.891], [5.224, 5.297], [6.68, 6.769], [8.056, 8.124], [9.449, 9.545], [10.914, 10.98], [12.308, 12.393], [13.751, 13.841], [15.029, 15.115], [16.365, 16.44], [17.775, 17.874], [19.205, 19.294], [20.582, 20.674], [22.039, 22.116], [23.565, 23.66], [24.872, 24.952]]),
    shoes: P("shoe", [[2.443, 2.501], [2.562, 2.6], [3.356, 3.476], [3.495, 3.592], [3.906, 3.966], [4.005, 4.053], [4.127, 4.291], [5.001, 5.187], [5.222, 5.3], [6.343, 6.386], [6.829, 7.095], [7.504, 7.574], [7.648, 7.927], [9.052, 9.288], [9.65, 9.69], [9.935, 9.979], [10.545, 10.62], [10.655, 10.728], [10.766, 11.036], [11.967, 12.038], [12.106, 12.248], [12.331, 12.383], [13.969, 14.282], [14.665, 14.884], [16.093, 16.206], [16.466, 16.616], [16.635, 16.716], [16.748, 16.943], [18.402, 18.578], [18.665, 18.878], [19.342, 19.389], [19.478, 19.735], [21.272, 21.515], [21.772, 21.811], [21.948, 21.997], [22.294, 22.364], [23.118, 23.171], [23.657, 23.775], [23.801, 23.958], [24.346, 24.404]]),
    grunts: P("grunt", [[2.804, 3.192], [4.436, 4.838], [5.901, 6.254], [8.672, 8.991], [10.052, 10.507], [11.627, 11.949], [12.867, 13.429], [14.515, 14.904], [15.517, 15.974], [17.004, 17.541], [18.347, 18.767], [19.925, 20.439], [21.161, 21.681], [22.414, 22.644], [22.719, 23.319], [24.024, 24.247], [25.228, 25.798]]),
    crowd: P("reaction", [[24.853, 28.036]]),
    commentary: [{
      label: "firstLine",
      start: 0,
      end: 0.567
    }, {
      label: "underway",
      start: 0.871,
      end: 1.582
    }, {
      label: "lastLine",
      start: 26.966,
      end: 27.763
    }]
  };
  let q = [{
    label: "serve",
    start: 0
  }, {
    label: "wide",
    start: 16.65
  }, {
    label: "final",
    start: 23.25
  }];
  var K = e.i(536925);
  var F = e.i(940106);
  var H = e.i(154951);
  var z = e.i(544584);
  let $ = [{
    label: "recorded",
    camera: null
  }, {
    label: "study",
    camera: x
  }, {
    label: "overhead",
    camera: w
  }];
  let U = Object.keys(B);
  let G = e => `${e * 100 / 28.062}cqw`;
  let V = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-100";
  let W = "inline-flex min-h-11 min-w-0 cursor-pointer items-center justify-center gap-2 rounded-full leading-[1.3] wrap-anywhere";
  let Y = "absolute inset-0 block size-full";
  function J(e, t, r) {
    let i = e.formatNumber(r, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return t.replace("{time}", i);
  }
  let Q = (0, r.memo)(function ({
    name: e,
    labels: i,
    replay: n,
    selected: a
  }) {
    let l = (0, f.f)();
    let s = e !== "commentary" || i.underway ? B[e] : B.commentary.filter(e => e.label !== "underway");
    let o = e === "commentary" && i.replayCommentary ? i.replayCommentary : i.replayEvent;
    let [c, u] = (0, r.useState)(0);
    return <t.Fragment><span>{i[e]}</span><div className={(0, d.q)(z.default.lane, z.default[e], "@container relative mx-2 min-h-8 self-stretch")} role="toolbar" aria-label={i[e]} dir="ltr" onKeyDown={e => {
        let t = function (e, t, r) {
          switch (e.key) {
            case "Home":
              return 0;
            case "End":
              return r - 1;
            case "ArrowRight":
              return (t + 1) % r;
            case "ArrowLeft":
              return (t + r - 1) % r;
            default:
              return null;
          }
        }(e, c, s.length);
        if (t !== null) {
          e.preventDefault();
          e.currentTarget.querySelectorAll("button")[t].focus();
        }
      }}>{s.map((e, r) => {
          let m = o.replace("{event}", i[e.label]).replace("{time}", J(l, i.seconds, e.start));
          let f = r === 0 ? 0 : (s[r - 1].start + e.start) / 2;
          let p = r === s.length - 1 ? 28.062 : (s[r + 1].start + e.start) / 2;
          return <button type="button" className={(0, d.q)(z.default.mark, V, "absolute inset-y-0 cursor-pointer")} title={m} aria-label={m} aria-current={a === e.start || undefined} tabIndex={c === r ? 0 : -1} onFocus={() => u(r)} style={{
            "--at": G(e.start),
            "--length": G(e.end - e.start),
            "--left": G(f),
            "--right": G(p)
          }} onClick={() => n(e.start, s[r - 1]?.end ?? 0)} key={e.start} />;
        })}</div></t.Fragment>;
  });
  function X({
    src: e,
    poster: i,
    labels: l
  }) {
    let o = (0, r.useId)();
    let v = (0, f.f)();
    let j = (0, p.f)(v.locale);
    let [O, T] = (0, r.useState)(true);
    let [P, B] = (0, r.useState)(true);
    let G = O ? s : c;
    let [Z, ee] = (0, r.useState)(null);
    let {
      time: et,
      playing: er,
      loading: ei,
      error: en,
      visibilityRef: ea,
      seen: el,
      isVisible: es,
      videoProps: eo,
      play: ec,
      toggle: eu,
      seek: ed
    } = function () {
      let e = (0, r.useRef)(null);
      let t = (0, r.useRef)(null);
      let [i, n] = (0, r.useState)(0);
      let [a, l] = (0, r.useState)("paused");
      let s = a === "playing";
      let {
        visibilityRef: o,
        isVisible: c
      } = (0, H.f)();
      let [u, d] = (0, r.useState)(false);
      (0, r.useEffect)(() => {
        if (c) {
          d(true);
        } else if (e.current && !e.current.paused) {
          e.current.pause();
        }
      }, [c]);
      let m = (0, r.useCallback)(r => {
        let i = e.current;
        if (i) {
          n(r);
          if (i.readyState >= 1) {
            i.currentTime = r;
          } else {
            t.current = r;
            i.preload = "auto";
            if (i.networkState !== HTMLMediaElement.NETWORK_LOADING) {
              i.load();
            }
          }
        }
      }, []);
      let f = (0, r.useCallback)(t => {
        let r = e.current;
        if (r) {
          if (r.error) {
            r.load();
          }
          if (t !== undefined) {
            m(t);
          } else if (r.ended || r.currentTime >= 28.052) {
            m(0);
          }
          r.play().catch(e => {
            if (!(e instanceof DOMException) || e.name !== "AbortError") {
              l("error");
            }
          });
        }
      }, [m]);
      let p = (0, r.useCallback)(r => {
        if (t.current === null && !e.current?.seeking) {
          n(r);
        }
      }, []);
      (0, F.f)({
        videoRef: e,
        enabled: s,
        playing: s,
        onFrame: p
      });
      return {
        visibilityRef: o,
        isVisible: c,
        seen: u,
        time: i,
        playing: s,
        loading: a === "loading",
        error: a === "error",
        seek: m,
        play: f,
        toggle: () => {
          if (e.current && !e.current.paused) {
            e.current.pause();
          } else {
            f();
          }
        },
        videoProps: {
          ref: e,
          onLoadedMetadata: () => {
            if (e.current && t.current !== null) {
              e.current.currentTime = t.current;
              t.current = null;
            }
          },
          onPlay: () => l("loading"),
          onWaiting: () => {
            if (!e.current?.paused) {
              l("loading");
            }
          },
          onPlaying: () => l("playing"),
          onPause: () => {
            if (!e.current?.error) {
              l("paused");
            }
          },
          onError: () => l("error"),
          onEnded: () => {
            l("paused");
            n(28.062);
          },
          onSeeked: () => {
            let t = e.current;
            if (t) {
              p(t.currentTime);
            }
          },
          onTimeUpdate: () => {
            let t = e.current;
            if (t && (t.paused || Math.abs(t.currentTime - i) > 0.12)) {
              p(t.currentTime);
            }
          }
        }
      };
    }();
    let {
      canvas: em,
      camera: ef,
      selectCamera: ep,
      rotateCamera: eh
    } = function (e, t, i) {
      let n = (0, r.useRef)(null);
      let {
        width: a = 1280
      } = (0, K.S)({
        ref: n
      });
      let l = (0, K.T)("(prefers-reduced-motion: reduce)", {
        initializeWithValue: false
      });
      let [s, o] = (0, r.useState)(null);
      let c = (0, r.useRef)(k(null));
      let u = (0, r.useRef)(null);
      let d = Math.min(y, Math.max(0, Math.floor(e * 24 + 0.0001)));
      let m = s || t ? d : null;
      let f = (0, r.useEffectEvent)(() => {
        if (n.current && i) {
          (function (e, t, r, i, n) {
            let a = e.getContext("2d");
            if (!a || !n) {
              return;
            }
            a.clearRect(0, 0, e.width, e.height);
            a.save();
            a.lineJoin = "round";
            a.lineCap = "round";
            let l = r.video === 1;
            e.style.opacity = l ? "1" : String(I((1 - r.video) / 0.085));
            if (l) {
              if (i) {
                let r;
                let i;
                a.scale(e.width / 1920, e.height / 1080);
                r = Math.max(0, t - 6);
                (i = a.createLinearGradient(...b(r), ...b(t))).addColorStop(0, "#efffb100");
                i.addColorStop(0.5, "#e4fa91a6");
                i.addColorStop(1, D);
                R(a, Array.from({
                  length: t - r + 1
                }, (e, t) => b(r + t)), i, 4.6);
              }
            } else {
              let l = a.createLinearGradient(0, 0, 0, e.height);
              l.addColorStop(0, "#172c35");
              l.addColorStop(1, "#26464a");
              a.fillStyle = l;
              a.fillRect(0, 0, e.width, e.height);
              (function (e, t, r, i, n) {
                let a = Math.cos(r.yaw);
                let l = Math.sin(r.yaw);
                let s = Math.sin(r.elevation);
                let o = Math.cos(r.elevation);
                let {
                  video: c
                } = r;
                let {
                  width: u,
                  height: d
                } = e.canvas;
                let m = u / 1920;
                let f = Math.min(1, o / Math.cos(x.elevation));
                let p = u / 2 - (f * 30 + o * 35) * (1 - c);
                let h = M(d / 2 + f * 27 - o * 56, (255 + S * (N - 850)) * m, c);
                let g = M(o / 50, C, c);
                let v = M(17.8 + o * 15, N * m / 10.97, c);
                if (c > 0) {
                  let e = 1 - I(c);
                  for (let t of [-5.485, 5.485]) {
                    for (let r of [-11.885, 11.885]) {
                      let i = t * a + r * l;
                      let n = r * a - t * l;
                      let o = 1 - n * g;
                      v = Math.min(v, ((i > 0 ? u - p : p) - e * 20) * o / Math.abs(i), ((n > 0 ? d - h : h) - e * 48) * o / Math.abs(n * s));
                    }
                  }
                }
                function b([e, t, r]) {
                  let i = t * a - e * l;
                  let n = v / (1 - i * g - r * s * (1 - c) / 50);
                  return [p + (e * a + t * l) * n, h + (i * s - r * M(o, 1, c)) * n];
                }
                let w = "#f4f7ee";
                function j(t, r, i = w, n = 2) {
                  R(e, [b(t), b(r)], i, n);
                }
                function k(t, r, i, n = i) {
                  R(e, [b([-t, -r, 0]), b([t, -r, 0]), b([t, r, 0]), b([-t, r, 0])], n, 2.5, i);
                }
                k(8.75, 17.75, "#345758");
                k(5.485, 11.885, "#57618e", w);
                for (let e of [-1, 1]) {
                  let t = e * 4.115;
                  let r = e * 6.4;
                  j([t, -11.885, 0], [t, 11.885, 0]);
                  j([-4.115, r, 0], [4.115, r, 0]);
                  j([0, e * 11.885, 0], [0, e * 11.705, 0]);
                }
                j([0, -6.4, 0], [0, 6.4, 0]);
                R(e, [b([-6.4, 0, 0]), b([6.4, 0, 0]), b([6.4, 0, 1.07]), b([-6.4, 0, 1.07])], "#ffffff40", 1, "#15242fc9");
                for (let e = -15; e <= 15; e++) {
                  j([e * 0.4, 0, 0], [e * 0.4, 0, 1.07], "#ffffff40", 1);
                }
                for (let e = 1; e < 4; e++) {
                  j([-6.4, 0, e * 1.07 / 4], [6.4, 0, e * 1.07 / 4], "#ffffff40", 1);
                }
                for (let e of [-6.4, 6.4]) {
                  j([e, 0, 0], [e, 0, 1.07], w, 3);
                }
                j([-6.4, 0, 1.07], [6.4, 0, 1.07], w, 3);
                let O = _(t);
                e.beginPath();
                e.arc(...b([O[0], O[1], 0]), 5, 0, Math.PI * 2);
                e.fillStyle = "#13232666";
                e.fill();
                if (i) {
                  let r = E.findLast(e => e <= t) ?? 0;
                  let i = Array.from({
                    length: (E.find(e => e > t) ?? y) - r + 1
                  }, (e, t) => b(_(r + t)));
                  e.setLineDash([5, 8]);
                  R(e, i, "#ffffff99", 2);
                  e.setLineDash([]);
                  R(e, i.slice(Math.max(0, t - r - 16), t - r + 1), D, 4);
                  let n = L.findLast(e => e <= t && e !== y);
                  if (n && t - n < 12) {
                    let r = (t - n) / 12;
                    e.globalAlpha = 1 - r;
                    e.beginPath();
                    e.arc(...b(_(n)), 10 + r * 15, 0, Math.PI * 2);
                    e.strokeStyle = A.includes(n) ? "#ffc582" : D;
                    e.lineWidth = 3;
                    e.stroke();
                    e.globalAlpha = 1;
                  }
                }
                (function (e, [t, r], i) {
                  e.beginPath();
                  e.arc(t, r, i, 0, Math.PI * 2);
                  e.fillStyle = D;
                  e.fill();
                  e.strokeStyle = "#32431980";
                  e.lineWidth = 1.5;
                  e.stroke();
                })(e, b(O), n);
              })(a, t, r, i, Math.max(4, e.width * 3 / n));
            }
            a.restore();
          })(n.current, d, c.current, t, a);
        }
      });
      (0, r.useLayoutEffect)(() => {
        let e;
        let t = k(s);
        if (!u.current || !i || l) {
          u.current = null;
          c.current = t;
          f();
          return;
        }
        let {
          from: r,
          start: n,
          duration: a
        } = u.current;
        (function i(l) {
          let s = (l - n) / a;
          if (s < 1) {
            let n;
            let a;
            let l;
            a = I((s - (n = (r.video === 1) * 0.12)) / ((t.video === 1 ? 0.88 : 1) - n));
            l = t.yaw - r.yaw;
            c.current = {
              yaw: r.yaw + Math.atan2(Math.sin(l), Math.cos(l)) * a,
              elevation: M(r.elevation, t.elevation, a),
              video: M(r.video, t.video, I(s))
            };
            e = requestAnimationFrame(i);
          } else {
            c.current = t;
            u.current = null;
          }
          f();
        })(performance.now());
        return () => cancelAnimationFrame(e);
      }, [s, l, i]);
      (0, r.useLayoutEffect)(() => {
        if (!u.current) {
          f();
        }
      }, [m, t, a]);
      return {
        canvas: n,
        camera: s,
        selectCamera: function (e) {
          if (e !== s) {
            u.current = {
              from: c.current,
              start: performance.now(),
              duration: c.current.video || !e ? 760 : 560
            };
            o(e);
          }
        },
        rotateCamera: function (e, t = 0) {
          if (!e && !t) {
            return;
          }
          let r = c.current;
          let i = {
            yaw: r.yaw + e,
            elevation: Math.max(0.16, Math.min(Math.PI / 2, r.elevation + t))
          };
          c.current = {
            ...i,
            video: r.video
          };
          if (u.current && r.video) {
            u.current.from = {
              ...i,
              video: u.current.from.video
            };
          } else {
            u.current = null;
          }
          o(i);
        }
      };
    }(et, O, es);
    let eg = ef ? ef.elevation === w.elevation ? "overhead" : "study" : "recorded";
    let ev = (0, r.useRef)(null);
    let ey = (0, r.useCallback)((e, t) => {
      ee(e);
      ec(Math.max(t, e - 0.3));
    }, [ec]);
    return <g.f visibilityRef={ea} dir={j} label={l.title} caption={l.disclosure}><div className="space-y-1 p-(--av-inset)"><h3 className="text-h4">{l.title}</h3>{l.summary && <p className="max-w-[78ch] text-pretty text-primary-60">{l.summary}</p>}</div><div className="relative aspect-video overflow-hidden bg-[#16252e]" id={o}><m.f {...eo} className={Y} playsInline={true} preload="none" poster={el ? i : undefined} src={e} muted={!P} aria-hidden={!!ef} aria-label={l.video} /><canvas ref={em} width={1280} height={720} aria-hidden={!ef} role={ef ? "img" : undefined} aria-label={ef ? l.court : undefined} className={(0, d.q)(Y, ef ? "cursor-grab touch-pan-y active:cursor-grabbing" : "pointer-events-none")} onPointerDown={e => {
          if (ef && e.isPrimary && e.button === 0) {
            e.currentTarget.setPointerCapture(e.pointerId);
            ev.current = {
              x: e.clientX,
              y: e.clientY
            };
          }
        }} onPointerMove={e => {
          if (!ev.current || !e.currentTarget.hasPointerCapture(e.pointerId)) {
            return;
          }
          let {
            x: t,
            y: r
          } = ev.current;
          let i = e.currentTarget.clientWidth;
          ev.current = {
            x: e.clientX,
            y: e.clientY
          };
          eh((e.clientX - t) * Math.PI * 2 / i, (e.clientY - r) * Math.PI / i);
        }} onLostPointerCapture={() => {
          ev.current = null;
        }} />{ef && <div className="absolute inset-e-2 bottom-2 flex gap-1" role="group" aria-label={l.camera}>{["left", "right"].map(e => {
            let _Component16 = e === "left" ? a.f : n;
            return <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-full bg-black/50 text-white hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" aria-label={l[e]} title={l[e]} onClick={() => eh((e === "left" ? 1 : -1) * Math.PI / 12)} key={e}><_Component16 width={16} height={16} aria-hidden="true" /></button>;
          })}</div>}</div><h.V controls={o} labels={l} playing={er} loading={ei} onTogglePlay={() => {
        ee(null);
        eu();
      }} time={et} duration={28.062} seekLabel={l.position} seekDirection="ltr" onSeek={e => {
        ee(null);
        ed(e);
      }} sound={P} onToggleSound={() => B(e => !e)} /><div className="px-(--av-inset)">{en && <p role="alert">{l.error}</p>}<div className="flex flex-wrap items-center gap-2 border-b border-primary-12 pb-(--av-inset)"><span id={o + "-views"} className="me-1 font-medium @max-[441px]:w-full">{l.views}</span><div className="grid min-w-0 grid-flow-col gap-0.5 rounded-full bg-primary-4 px-1 @max-[441px]:w-full @max-[336px]:text-[13px]" role="group" aria-labelledby={o + "-views"}>{$.map(e => <button className={(0, d.q)(W, V, z.default.preset, "relative isolate p-3 text-balance hyphens-auto text-primary-60 hover:text-primary-100 aria-pressed:text-primary-100 @max-[441px]:px-[5px] @max-[336px]:px-[3px]")} type="button" aria-pressed={eg === e.label} aria-controls={o} onClick={() => {
              ev.current = null;
              ep(e.camera);
            }} key={e.label}>{l[e.label]}</button>)}</div><button type="button" className={(0, d.q)(W, V, "bg-primary-4 px-4 py-2 text-primary-100 hover:bg-primary-12", "@max-[441px]:mx-auto", {
            "inset-ring inset-ring-primary-44": O
          })} aria-pressed={O} aria-controls={o} title={l.path} onClick={() => T(e => !e)}><G className="shrink-0" width={16} height={16} aria-hidden="true" />{l.path}</button></div><div className="mt-(--av-inset) flex flex-wrap items-baseline gap-x-3 gap-y-1"><span id={o + "-audio"} className="font-medium">{l.events}</span>{l.replayHint && <span className="text-primary-60">{l.replayHint}</span>}</div><div className="mt-2 mb-(--av-inset) grid grid-cols-[112px_minmax(0,1fr)] items-center gap-x-5 leading-[1.3] text-primary-60 @max-[481px]:grid-cols-[min(96px,32%)_minmax(0,1fr)] @max-[481px]:gap-x-3" role="group" aria-labelledby={o + "-audio"} style={{
          "--time": `${et * 100 / 28.062}%`
        }}>{U.map(e => <Q name={e} labels={l} replay={ey} selected={Z} key={e} />)}</div><div className="flex flex-wrap items-center gap-x-6 border-t border-primary-12 py-2 @max-[680px]:flex-col @max-[680px]:items-stretch" role="group" aria-labelledby={o + "-moments"}><span id={o + "-moments"} className="font-medium @max-[680px]:pt-2">{l.passages}</span>{q.map(e => <button className={(0, d.q)(V, "group/moment flex min-h-11 min-w-0 cursor-pointer items-center gap-2 text-start")} type="button" onClick={() => {
            ee(null);
            ec(e.start);
          }} key={e.label}><u.f aria-hidden="true" className="size-4 shrink-0" /><bdi className="shrink-0 text-primary-60 tabular-nums @max-[680px]:min-w-[6ch]">{J(v, l.seconds, e.start)}</bdi><span className="underline-offset-4 group-hover/moment:underline group-focus-visible/moment:underline">{l[e.label]}</span></button>)}</div></div></g.f>;
  }
  e.s(["default", 0, function ({
    data: e
  }) {
    if (e?.src && e.poster && e.labels?.seconds && e.labels.replayEvent) {
      return <X {...e} key={e.src} />;
    } else {
      return null;
    }
  }], 61109);
}, 940106, e => {
  "use strict";

  var t = e.i(138914);
  e.s(["f", 0, function ({
    videoRef: e,
    enabled: r,
    playing: i,
    useCurrentTime: n = false,
    onFrame: a
  }) {
    (0, t.useEffect)(() => {
      let t = e.current;
      if (!r || !t) {
        return;
      }
      if (t.requestVideoFrameCallback && !n) {
        let e = 0;
        let r = (i, n) => {
          if (!t.seeking) {
            a(n.mediaTime);
          }
          e = t.requestVideoFrameCallback(r);
        };
        e = t.requestVideoFrameCallback(r);
        return () => t.cancelVideoFrameCallback(e);
      }
      if (!i) {
        return;
      }
      let l = 0;
      let s = () => {
        if (t.readyState > 0 && !t.seeking) {
          a(t.currentTime);
        }
        l = requestAnimationFrame(s);
      };
      l = requestAnimationFrame(s);
      return () => cancelAnimationFrame(l);
    }, [r, e, n, i, a]);
  }]);
}, 60240, 801625, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(138914);
  var i = e.i(453214);
  var n = e.i(113444);
  var a = e.i(517172);
  let l = ["CA", "AU", "BR", "DO", "EC", "IN", "JP", "MY", "NG", "PK", "PH", "TW", "TH", "AE", "US", "NO"];
  let s = ["ID", "NZ", "SA", "KR", "TR", "VN", "CO", "PE", "CL", "DE"];
  let o = [];
  let c = ["GR", "RU", "ES"];
  function u(e) {
    if (c.includes(e)) {
      return "omitted";
    } else if (o.includes(e)) {
      return "auto-opt-out";
    } else if (l.includes(e)) {
      return "auto-opt-in";
    } else if (s.includes(e)) {
      return "express-opt-in";
    } else {
      return "soft-opt-in";
    }
  }
  e.s(["f", 0, u], 801625);
  let d = (e, r) => r === "auto-opt-out" ? e({
    id: "pTOmYB",
    defaultMessage: [{
      type: 0,
      value: "OpenAI will use your contact details to send marketing communications via email about its products, services and events. If you do not wish to receive these messages, please check this box."
    }]
  }) : r === "express-opt-in" ? e({
    id: "HIjBJ6",
    defaultMessage: [{
      type: 0,
      value: "I would like to receive marketing communications from OpenAI via email about its products, services and events. I understand that I may withdraw this consent at any time by clicking the unsubscribe link in a related marketing communication or by visiting "
    }, {
      type: 8,
      value: "link",
      children: []
    }]
  }, {
    link: () => {
      let e = "go.openai.com/Unsubscribe.html";
      return <i.default className="underline underline-offset-2" href={`https://${e}`} target="_blank">{e}</i.default>;
    }
  }) : e({
    id: "FnbwbR",
    defaultMessage: [{
      type: 0,
      value: "I would like to receive marketing communications from OpenAI via email about its products, services and events. If you do not want to receive marketing communications, please uncheck this box."
    }]
  });
  let m = "mkto_email_operational_opt_in";
  e.s(["f", 0, () => {
    let {
      country: e
    } = (0, n.f)();
    let {
      formatMessage: t
    } = (0, a.f)();
    return (0, r.useMemo)(() => {
      let r = {
        type: "hidden",
        name: "mkto_ip_country_form_fill",
        defaultValue: e
      };
      let i = u(e);
      if (i === "omitted") {
        return [r];
      } else if (i === "auto-opt-out") {
        return [{
          type: "checkbox",
          name: "mkto_email_operational_opt_out",
          options: [{
            label: d(t, i),
            isChecked: false,
            value: "yes"
          }],
          className: "col-span-2"
        }, {
          type: "hidden",
          name: m,
          defaultValue: "yes"
        }, r];
      } else if (i === "auto-opt-in") {
        return [{
          type: "hidden",
          name: m,
          defaultValue: "yes"
        }, r];
      } else {
        return [{
          type: "checkbox",
          name: m,
          options: [{
            label: d(t, i),
            isChecked: i !== "express-opt-in",
            value: "yes"
          }],
          className: "col-span-2"
        }, r];
      }
    }, [e, t]);
  }], 60240);
}, 332656, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(265552);
  var i = e.i(555771);
  var n = e.i(7284);
  var a = e.i(138914);
  var l = e.i(25027);
  var s = e.i(453214);
  var o = e.i(678797);
  var c = e.i(517172);
  var u = e.i(859589);
  var d = e.i(347706);
  var m = e.i(157997);
  var f = e.i(390330);
  var p = e.i(78877);
  let h = {
    "pixel-paint": "https://cdn.openai.com/gpt-examples/8bb583e0-e9ad-4cb2-9bcc-b354882a81ee/pixel-paint.html",
    "typing-speed-race": "https://cdn.openai.com/gpt-examples/347e4f74-4305-4658-ad98-8e2c6af4013e/typing-speed-race.html",
    "jumping-ball-runner": "https://cdn.openai.com/gpt-examples/9cf9ff04-74aa-4989-845d-983cd048315a/jumping-ball-runner.html",
    "virtual-drum-kit": "https://cdn.openai.com/gpt-examples/c555bf64-580b-420c-b729-378d028be97d/virtual-drum-kit.html",
    "lofi-visualizer-96": "https://cdn.openai.com/gpt-examples/5668ed0e-8b4d-4321-ad57-75135c76eac0/lofi-visualizer-96.html",
    "audio-step-sequencer": "https://cdn.openai.com/gpt-examples/d373b1b4-5e68-4439-8e57-cab2dc246abb/audio-step-sequencer.html",
    espresso: "https://gpt5-coding-examples.vercel.app/espresso",
    "asteroid-game": "https://gpt5-coding-examples.vercel.app/asteroid-game",
    "cartpole-5.1-codex-turbo": "https://cdn.openai.com/gpt-examples/10810c35-3f34-4ce4-a09f-efa08389eee6/cartpole-5.1-codex-turbo.html",
    "cartpole-5.1-codex": "https://cdn.openai.com/gpt-examples/6191f0a5-c57e-452a-a5be-60efcb305443/cartpole-5.1-codex.html",
    "kanban-5.1-codex-turbo": "https://cdn.openai.com/gpt-examples/f6a89032-39a3-4f06-bc6f-3035e1d99828/kanban-5.1-codex-turbo.html",
    "kanban-5.1-codex": "https://cdn.openai.com/gpt-examples/854492d8-d1e8-4221-b112-58b70e5441a7/kanban-5.1-codex.html",
    "snells-5.1-codex-turbo": "https://cdn.openai.com/gpt-examples/16f729e9-237c-4eb4-b437-4bd5d836c07a/snells-5.1-codex-turbo.html",
    "snells-5.1-codex": "https://cdn.openai.com/gpt-examples/1527331d-0eed-4e7a-9812-646398e8b9bb/snells-5.1-codex.html",
    "solar-system-5.1-codex-turbo": "https://cdn.openai.com/gpt-examples/8b55fc8f-3510-4eb1-b0d8-931aba7afdd2/solar-system-5.1-codex-turbo.html",
    "solar-system-5.1-codex": "https://cdn.openai.com/gpt-examples/733cb06a-3395-4ef0-9db0-01d14e7bcd6d/solar-system-5.1-codex.html",
    "holiday-card-for-kids-5.2": "https://cdn.openai.com/gpt-examples/adb7d7b0-1795-441d-aadf-c30eb3dab9df/holiday-card-for-kids-5.2.html",
    "ocean-wave-simulation-5.2": "https://cdn.openai.com/gpt-examples/463f0557-6d02-4392-b0b1-c8bd94b5cf82/ocean-wave-simulation-5.2.html",
    "typing-rain-5.2": "https://cdn.openai.com/gpt-examples/30f69d72-b99a-492c-8583-29618e6a00e8/typing-rain-5.2.html"
  };
  e.s(["default", 0, ({
    className: e,
    data: {
      demo: g,
      accessibilityTitle: v,
      source: y,
      style: b,
      fullWidth: x,
      inheritParentWidth: w = false,
      allowFullscreen: E = false,
      resizeToContent: A = false,
      madeWithChatGPTBadge: L
    } = {},
    localizedRichTextItems: S
  }) => {
    let {
      playerRef: N,
      iframeRef: C,
      buttonRef: j,
      supported: k,
      isFullscreen: M,
      expanded: I,
      toggle: O,
      notifyDemo: T
    } = function (e) {
      let t = (0, a.useRef)(null);
      let r = (0, a.useRef)(null);
      let i = (0, a.useRef)(null);
      let n = (0, a.useRef)(null);
      let [l, s] = (0, a.useState)(false);
      let [o, c] = (0, a.useState)(false);
      let [u, d] = (0, a.useState)(false);
      let m = o || u;
      (0, p.f)(u, "[popover]");
      let f = () => {
        let e = n.current;
        if (e?.isConnected && document.activeElement !== e) {
          e.focus({
            preventScroll: true
          });
        }
        n.current = null;
      };
      (0, a.useEffect)(() => {
        let r = t.current;
        if (!e || !r) {
          return;
        }
        s(!!r.requestFullscreen || !!r.showPopover);
        let i = () => {
          let e = document.fullscreenElement === r;
          c(e);
          if (!e && document.fullscreenElement === null) {
            f();
          }
        };
        document.addEventListener("fullscreenchange", i);
        return () => document.removeEventListener("fullscreenchange", i);
      }, [e]);
      (0, a.useEffect)(() => {
        let e = t.current;
        if (!u || !e) {
          return;
        }
        e.popover = "manual";
        e.showPopover();
        if (!e.contains(document.activeElement)) {
          i.current?.focus({
            preventScroll: true
          });
        }
        let n = [];
        for (let t = e; t.parentElement && t !== document.body; t = t.parentElement) {
          for (let e of t.parentElement.children) {
            if (e !== t && e instanceof HTMLElement && !e.inert) {
              e.inert = true;
              n.push(e);
            }
          }
        }
        let a = e => {
          if (e.key === "Escape" && !e.defaultPrevented) {
            d(false);
          }
        };
        let l = e => {
          let t = r.current;
          if (t && e.source === t.contentWindow && e.origin === new URL(t.src).origin && e.data?.type === "demo:escape") {
            d(false);
          }
        };
        document.addEventListener("keydown", a);
        window.addEventListener("message", l);
        return () => {
          document.removeEventListener("keydown", a);
          window.removeEventListener("message", l);
          for (let e of n) {
            e.inert = false;
          }
          e.removeAttribute("popover");
          f();
        };
      }, [u]);
      let h = (0, a.useCallback)(() => {
        let t = r.current;
        if (e && t) {
          t.contentWindow?.postMessage({
            type: "demo:fullscreen",
            active: m
          }, new URL(t.src).origin);
        }
      }, [e, m]);
      (0, a.useEffect)(h, [h]);
      let g = async () => {
        let e = t.current;
        if (e) {
          if (u) {
            d(false);
          } else if (document.fullscreenElement === e) {
            await document.exitFullscreen().catch(() => {});
          } else {
            n.current = document.activeElement === r.current ? r.current : i.current;
            if (document.fullscreenEnabled !== false && e.requestFullscreen) {
              try {
                await e.requestFullscreen();
                return;
              } catch {}
            }
            if (e.isConnected && typeof e.showPopover == "function") {
              d(true);
            }
          }
        }
      };
      return {
        playerRef: t,
        iframeRef: r,
        buttonRef: i,
        supported: l,
        isFullscreen: m,
        expanded: u,
        toggle: g,
        notifyDemo: h
      };
    }(E);
    let [_, R] = (0, a.useState)(null);
    let {
      aspectRatio: D,
      height: P,
      maxHeight: B,
      minHeight: q,
      ...K
    } = b ?? {};
    let F = (0, c.f)();
    let H = (0, u.J)(F.locale);
    let z = (0, m.R)(H);
    let $ = y ?? (g ? h[g] : undefined);
    if (z.renderNode) {
      z.renderNode[i.INLINES.HYPERLINK] = (e, r) => <s.default href={e.data.uri} external={true} className="underline">{r}</s.default>;
    }
    (0, a.useEffect)(() => {
      let e;
      if (!A || !$) {
        return;
      }
      try {
        e = new URL($).origin;
      } catch {
        return;
      }
      let t = t => {
        if (t.origin !== e || t.source !== C.current?.contentWindow) {
          return;
        }
        let r = t.data;
        if (r?.type === "resize" && typeof r.height == "number" && Number.isFinite(r.height)) {
          R({
            height: Math.min(3000, Math.max(320, Math.round(r.height))),
            src: $
          });
        }
      };
      window.addEventListener("message", t);
      return () => window.removeEventListener("message", t);
    }, [C, A, $]);
    if (!g && !y) {
      return null;
    }
    let U = _ && _.src === $ ? _.height : null;
    let G = M ? F.formatMessage({
      id: "vY5ulr",
      defaultMessage: [{
        type: 0,
        value: "Exit interactive fullscreen"
      }]
    }) : F.formatMessage({
      id: "6GoKby",
      defaultMessage: [{
        type: 0,
        value: "Enter interactive fullscreen"
      }]
    });
    return <div className={(0, n.q)("@container w-full min-w-0", {
      [(0, n.q)(d.d, d.D)]: !w
    }, e)}><div className={(0, n.q)("w-full min-w-0", d.A, {
        "col-span-full": !w,
        [d.r]: !x && !w
      })}>{(0, f.f)($) && <div className={(0, n.q)("relative mb-2 block aspect-9/16 w-full overflow-hidden border-none bg-background @md:aspect-16/9", "group-[&]/feature-card:last:mb-0", {
          "min-h-[400px]": !q,
          "transition-[height] duration-medium ease-curve-d motion-reduce:transition-none": A
        })} style={{
          aspectRatio: D,
          height: U ? `${U}px` : P,
          maxHeight: B,
          minHeight: q
        }}><div ref={N} role={I ? "dialog" : undefined} aria-modal={I || undefined} aria-label={I ? v ?? G : undefined} className={(0, n.q)("absolute inset-0 bg-background", I && "fixed! m-0 h-dvh max-h-none w-full max-w-none border-0 p-0")}><iframe ref={C} src={$} title={v} className="absolute inset-0 size-full border-none" style={{
              ...K,
              aspectRatio: "unset"
            }} loading="lazy" onLoad={T} allow={E ? "fullscreen" : undefined} allowFullScreen={E} />{(L === "light" || L === "dark") && <o.U overlay={true} color={L} />}{E && k && <l.default ref={j} ariaLabel={G} icon={M ? "chevron-down-left-chevron-up-right-sm-collapse" : "arrow-up-right-arrow-down-left-md-expand"} iconClassName="size-4" size={32} variantClassName="bg-white-100 text-black-100! hover:bg-white-80 focus:bg-white-80 focus:outline-white-44" className="absolute inset-e-3 top-3 z-1 shadow-sm" onMouseDownCapture={e => e.preventDefault()} onClick={() => void O()} />}</div></div>}{S?.[0]?.richText && <div className="text-caption">{(0, r.documentToReactComponents)(S[0].richText, z)}</div>}</div></div>;
  }], 332656);
}, 122296, e => {
  e.v({
    divider: "_75rLAq_divider",
    dragTarget: "_75rLAq_dragTarget",
    frame: "_75rLAq_frame",
    handle: "_75rLAq_handle",
    labels: "_75rLAq_labels",
    slider: "_75rLAq_slider"
  });
}, 396320, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(517172);
  e.s(["f", 0, function ({
    unavailable: e = false
  }) {
    let i = (0, r.f)();
    return <div className="grid size-full place-items-center px-6 text-center text-caption text-primary-100" role="status">{e ? i.formatMessage({
        id: "yy3hEE",
        defaultMessage: [{
          type: 0,
          value: "PDF unavailable."
        }]
      }) : i.formatMessage({
        id: "+i9RmX",
        defaultMessage: [{
          type: 0,
          value: "Loading..."
        }]
      })}</div>;
  }]);
}, 812868, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(326610);
  var n = e.i(95379);
  var a = e.i(138914);
  var l = e.i(195816);
  var s = e.i(330941);
  var o = e.i(187131);
  var c = e.i(49585);
  var u = e.i(517172);
  var d = e.i(347706);
  var m = e.i(385814);
  var f = e.i(396320);
  let _Component17 = (0, i.default)(async () => {
    await e.A(377136);
    return e.A(54115);
  }, {
    loadableGenerated: {
      modules: [183832]
    },
    ssr: false
  });
  function _Component18({
    data: e,
    media: i,
    posterImage: g,
    pdfUrl: v
  }) {
    let y = (0, u.f)();
    let b = i?.[0];
    let x = (0, a.useContext)(s.b)?.staged ?? false;
    let [w, E] = (0, a.useState)("waiting");
    let [A, L] = (0, a.useState)(false);
    let S = (0, a.useCallback)(() => E("ready"), []);
    let [N, C] = (0, a.useState)();
    let [j, k] = (0, a.useState)(e?.defaultThumbnailsOpen ?? false);
    let M = !!v && j && e?.showThumbnails !== false;
    let I = typeof IntersectionObserver !== "undefined";
    let O = !!v && !x && w === "waiting";
    let [T, _] = (0, c.f)({
      enabled: O && I,
      rootMargin: "800px 0px"
    });
    (0, a.useEffect)(() => {
      if (O && (T || !I)) {
        E("loading");
      }
    }, [O, T, I]);
    let R = !!v && w !== "ready";
    let D = (({
      data: e,
      media: t
    }) => (0, m.s)(e?.aspectRatio) ?? (0, m.s)(t?.[0]?.ratio))({
      data: e,
      media: i
    }) ?? (g?.width && g.height ? g.width / g.height : undefined);
    let P = b?.altText || b?.asset?.title || b?.posterImage?.description || b?.asset?.file?.fileName || "PDF";
    return <div className={d.d}><div className={d.D}><figure ref={_} className={(0, r.q)(e?.fillContainer ? "col-span-full" : d.r, "font-sans")}><div aria-label={P} aria-roledescription={y.formatMessage({
            id: "w40TF9",
            defaultMessage: [{
              type: 0,
              value: "carousel"
            }]
          })} role="region" tabIndex={R ? 0 : undefined} aria-busy={R} className={(0, r.q)("relative flex min-h-60 w-full flex-col overflow-hidden rounded-sm bg-tertiary-100 focus-visible:outline", {
            "md:min-h-0": e?.fillContainer,
            "md:aspect-(--deck-ratio) md:min-h-40": !e?.fillContainer
          })} style={{
            "--deck-ratio": D ?? N ?? "16/9"
          }}><div className={(0, r.q)("relative grid aspect-(--deck-ratio) grow place-items-center", {
              "md:aspect-auto": !e?.fillContainer,
              "md:border-s-132 md:border-transparent": M
            })}>{!v && <f.f unavailable={true} />}{R && g && !A && <n.default src={g.src} alt={P} fill={true} className={(0, r.q)("object-contain", {
                "p-3 md:p-5": !e?.fillContainer
              })} loading="eager" unoptimized={true} onError={() => L(true)} />}</div><div className={(0, r.q)("h-12 shrink-0 border-t border-primary-12 md:h-14", {
              "max-md:mt-40": M
            })}>{R && <f.f />}</div>{v && (w === "ready" || w === "loading" && !x) && <div className={(0, r.q)("absolute inset-0", {
              invisible: R
            })} inert={R || undefined}><_Component17 data={e} pdfUrl={v} isRailOpen={j} onRailOpenChange={k} onInitialPageSettled={S} onPageAspectRatio={D ? undefined : C} /></div>}</div>{b?.caption && <figcaption className="mx-auto mt-3 max-w-[80ch] text-center text-caption text-primary-100"><o.f fillContainer={true} text={b.caption} className={(0, r.q)(l.f, "text-pretty")} /></figcaption>}</figure></div></div>;
  }
  e.s(["default", 0, function (e) {
    let r = function ({
      posterImage: e,
      initialPageImage: t,
      media: r
    }) {
      if (e) {
        return e;
      }
      if (t) {
        let {
          url: e,
          width: r,
          height: i
        } = t;
        return {
          src: e,
          width: r,
          height: i
        };
      }
      let i = r?.[0]?.posterImage?.file;
      if (!i?.url || i.contentType && !i.contentType.startsWith("image/")) {
        return;
      }
      let n = (0, m.D)((0, m.P)(i.url));
      if (n) {
        return {
          src: n,
          ...i.details?.image
        };
      }
    }(e);
    let i = (({
      data: e,
      media: t
    }) => {
      let r = t?.[0]?.asset?.file;
      if (!e?.sourceUrl && r?.contentType && r.contentType !== "application/pdf") {
        return;
      }
      let i = e?.sourceUrl ?? r?.url;
      if (i) {
        return (0, m.D)((0, m.P)(i));
      }
    })(e);
    return <_Component18 {...e} posterImage={r} pdfUrl={i} key={JSON.stringify([r?.src, i, e.data?.initialSlide])} />;
  }], 812868);
}, 366040, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(138914);
  var i = e.i(22074);
  var n = e.i(215453);
  var a = e.i(35527);
  var l = e.i(64060);
  var s = e.i(332346);
  var o = e.i(49585);
  var c = e.i(517172);
  var u = e.i(471927);
  var d = e.i(687399);
  let m = {
    src: e.i(712537).default,
    width: 1024,
    height: 1024,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRmgBAABXRUJQVlA4TFwBAAAvB8ABEM1VICICHghADgIAAIBfJQtUoIlUACABUAAABAAAAAAAAAAAAAAAEiQAAggAFJSGhAzDiOkCAAA8EIAcBAAAgPP/ZwOaFyhREAYAgAgAEgEBAAAAAAAAAAAACIBAEAULEAQAISJA4NJ7IAA5CAAAAOd/+2GONhUgglhCBAAAAAAAAAAAAAAAAAAAAAAAAAAABDAAEuUnwmweCGwOKgAAwPl/9zR6mAgBAAAAAQAAAABkAAAQIYhBAAGAAAAAAAAAIAAABAQRt/qTUTORqTVVqor8/dkI39isZfWTiIAo1Lr2rOvyahL+20jL36SEBKCtU8jiHOO79XyZ8xm2UaHrGADK5Ak+avSOcZi2Iy1TnPLep6oL4LNGRHi18nH40wMLX0k6OLCfvb9WLvL3xpxdQnB2P7cbNWCel3I8/r4MD/UOOfhltYxTs4D7CurH3Yc9+maKpGSkKD8="
  };
  function f() {
    let e = document.createElement("canvas");
    e.width = e.height = 1;
    e.style.backgroundImage = `url("${m.src}")`;
    e.style.backgroundSize = "contain";
    e.style.backgroundRepeat = "no-repeat";
    return (0, u.f)(e, () => {}, d.L);
  }
  var p = e.i(347706);
  var h = e.i(876589);
  class g {
    host;
    artwork;
    createFallback;
    globeScale;
    fps;
    onAnimationChange;
    interaction;
    layer;
    collisionTarget;
    reveal;
    pointerId;
    layoutScale;
    frame;
    time;
    previous;
    active;
    animated;
    destroyed;
    reducedMotion;
    mask;
    protectedRectangles;
    width;
    height;
    layout;
    resizeObserver;
    constructor(e, t, r, i, n, a, l) {
      this.host = e;
      this.artwork = t;
      this.createFallback = r;
      this.globeScale = i;
      this.fps = n;
      this.onAnimationChange = a;
      this.interaction = l;
      this.collisionTarget = document.createElement("div");
      this.pointerId = null;
      this.frame = 0;
      this.time = 0;
      this.previous = 0;
      this.active = false;
      this.animated = false;
      this.destroyed = false;
      this.reducedMotion = false;
      this.mask = "";
      this.protectedRectangles = "";
      this.width = 0;
      this.height = 0;
      this.layout = {
        x: 0,
        y: 0,
        halfSize: 0
      };
      this.resize = () => {
        let e = this.host.getBoundingClientRect();
        this.width = e.width;
        this.height = e.height;
        this.protectedRectangles = Array.from(this.host.querySelectorAll("[data-article-hero-copy-region]")).filter(e => e.textContent?.trim() || e.querySelector("button,a")).map(t => {
          let r = t.getBoundingClientRect();
          return `<rect x="${r.x - e.x - 24}" y="${r.y - e.y - 24}" width="${r.width + 48}" height="${r.height + 48}"/>`;
        }).join("");
        this.layout = (0, h.f)(this.width, this.height, this.globeScale, "centered");
        this.updateArtworkBounds(true);
        this.draw();
      };
      this.showFallback = () => {
        if (this.destroyed || this.layer && !this.animated) {
          return;
        }
        this.detachLayer();
        let e = this.createFallback();
        this.layer = e;
        e.element.style.visibility = "hidden";
        this.artwork.append(e.element);
        this.animated = false;
        this.schedule();
        this.draw();
        this.revealLayer(e);
        this.onAnimationChange(false);
      };
      this.onPointerDown = e => {
        if (e.button === 0 && e.isPrimary !== false && this.pointerId === null && this.layer?.interaction) {
          this.pointerId = e.pointerId;
          this.interaction?.focus({
            preventScroll: true
          });
          this.interaction?.setPointerCapture(e.pointerId);
          this.layer.interaction.grab(this.point(e));
        }
      };
      this.onPointerMove = e => {
        if (e.pointerId === this.pointerId) {
          this.layer?.interaction?.move(this.point(e), !this.active || this.reducedMotion);
          this.draw();
        }
      };
      this.onPointerUp = e => this.finishPointer(e, false);
      this.onPointerCancel = e => this.finishPointer(e, true);
      this.onKeyDown = e => {
        if (this.layer?.interaction && !e.altKey && !e.ctrlKey && !e.metaKey && ["ArrowLeft", "ArrowRight", "Home", "+", "=", "-"].includes(e.key)) {
          e.preventDefault();
          this.cancelInteraction();
          if (e.key === "Home") {
            this.layer.interaction.reset();
          } else if (["+", "=", "-"].includes(e.key)) {
            this.layer.interaction.zoom(e.key === "-" ? -0.05 : 0.05);
          } else {
            this.layer.interaction.rotate((e.key === "ArrowLeft" ? 1 : -1) * (e.shiftKey ? 10 : 2));
          }
          this.draw();
        }
      };
      this.tick = e => {
        if (this.active && this.animated && !this.destroyed) {
          if (!this.previous || e - this.previous >= 1000 / this.fps - 0.8) {
            this.time += this.previous ? Math.min((e - this.previous) / 1000, 0.05) : 0;
            this.previous = e;
            this.draw();
          }
          if (this.active && this.animated) {
            this.frame = requestAnimationFrame(this.tick);
          }
        }
      };
    }
    mount() {
      this.collisionTarget.className = `pointer-events-none absolute ${p.A}`;
      if (this.interaction) {
        this.interaction.hidden = true;
        this.interaction.addEventListener("pointerdown", this.onPointerDown);
        this.interaction.addEventListener("pointermove", this.onPointerMove);
        this.interaction.addEventListener("pointerup", this.onPointerUp);
        this.interaction.addEventListener("pointercancel", this.onPointerCancel);
        this.interaction.addEventListener("lostpointercapture", this.onPointerCancel);
        this.interaction.addEventListener("keydown", this.onKeyDown);
      }
      this.resizeObserver = new ResizeObserver(this.resize);
      this.resizeObserver.observe(this.host);
      this.host.querySelectorAll("[data-article-hero-copy-region]").forEach(e => this.resizeObserver?.observe(e));
      window.addEventListener("resize", this.resize);
      this.resize();
    }
    resize;
    updateArtworkBounds(e = false) {
      let t = this.layer?.interaction?.getScale() ?? 1;
      if (!e && t === this.layoutScale) {
        return;
      }
      this.layoutScale = t;
      let {
        x: r,
        y: i,
        halfSize: n
      } = this.layout;
      let a = n * t;
      for (let e of [this.collisionTarget, this.interaction]) {
        if (e) {
          Object.assign(e.style, {
            left: `${r - a}px`,
            top: `${i - a}px`,
            width: `${a * 2}px`,
            height: `${a * 2}px`
          });
        }
      }
      let l = Math.max(1, this.height);
      let s = Math.min(64, Math.max(0, i - a - 8));
      let o = Math.max(l - 64, Math.min(l, i + a + 8));
      let c = `<svg xmlns="http://www.w3.org/2000/svg" width="${this.width}" height="${this.height}"><defs><linearGradient id="edge" x1="0%" x2="0%" y1="0%" y2="100%"><stop offset="0" stop-color="white" stop-opacity="${s > 0 ? 0 : 1}"/><stop offset="${s / l}" stop-color="white"/><stop offset="${o / l}" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="${o < l ? 0 : 1}"/></linearGradient><filter id="blur" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="17.5"/></filter><mask id="copy"><rect width="100%" height="100%" fill="white"/><g fill="black" filter="url(#blur)">${this.protectedRectangles}</g></mask></defs><rect width="100%" height="100%" fill="url(#edge)" mask="url(#copy)"/></svg>`;
      this.mask = `url("data:image/svg+xml,${encodeURIComponent(c)}")`;
    }
    setLayer(e) {
      if (this.destroyed) {
        e.dispose();
      } else {
        this.detachLayer();
        this.layer = e;
        e.setReducedMotion?.(this.reducedMotion);
        e.element.style.visibility = "hidden";
        this.artwork.append(e.element);
        e.element.addEventListener("webglcontextlost", this.showFallback, true);
        this.animated = true;
        this.draw();
        if (this.layer === e) {
          this.revealLayer(e);
          if (this.interaction) {
            this.interaction.hidden = !e.interaction;
          }
          this.onAnimationChange(true);
          this.schedule();
        }
      }
    }
    revealLayer(e) {
      e.element.append(this.collisionTarget);
      e.element.style.visibility = "";
      if (!this.reducedMotion) {
        this.reveal = e.element.animate?.([{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: 650,
          easing: "ease-out"
        });
      }
    }
    detachLayer() {
      this.cancelInteraction();
      this.reveal?.cancel();
      this.reveal = undefined;
      this.layer?.element.removeEventListener("webglcontextlost", this.showFallback, true);
      this.layer?.dispose();
      this.layer = undefined;
      if (this.interaction) {
        this.interaction.hidden = true;
      }
    }
    showFallback;
    point(e) {
      return {
        x: e.clientX,
        y: e.clientY,
        time: performance.now()
      };
    }
    onPointerDown;
    onPointerMove;
    finishPointer(e, t) {
      if (e.pointerId === this.pointerId) {
        this.pointerId = null;
        this.layer?.interaction?.release(performance.now(), t, !this.active || this.reducedMotion);
        if (this.interaction?.hasPointerCapture(e.pointerId)) {
          this.interaction.releasePointerCapture(e.pointerId);
        }
        this.draw();
      }
    }
    onPointerUp;
    onPointerCancel;
    cancelInteraction() {
      let e = this.pointerId;
      this.pointerId = null;
      this.layer?.interaction?.cancel();
      if (e !== null && this.interaction?.hasPointerCapture(e)) {
        this.interaction.releasePointerCapture(e);
      }
    }
    onKeyDown;
    draw() {
      if (this.destroyed || !this.layer || this.width <= 0 || this.height <= 0) {
        return;
      }
      let {
        x: e,
        y: t,
        halfSize: r
      } = this.layout;
      try {
        this.updateArtworkBounds();
        this.layer.render(this.time, e, t, r, 1, this.mask);
      } catch {
        if (this.animated) {
          this.showFallback();
        }
      }
    }
    tick;
    schedule() {
      cancelAnimationFrame(this.frame);
      this.previous = 0;
      if (this.active && this.animated && !this.destroyed) {
        this.frame = requestAnimationFrame(this.tick);
      }
    }
    setActive(e, t) {
      if (this.reducedMotion !== t) {
        this.reducedMotion = t;
        this.layer?.setReducedMotion?.(t);
        if (t) {
          this.reveal?.finish();
        }
        this.draw();
      }
      let r = e && !t;
      if (!r) {
        this.cancelInteraction();
      }
      if (r !== this.active) {
        this.active = r;
        this.schedule();
      }
    }
    destroy() {
      this.destroyed = true;
      cancelAnimationFrame(this.frame);
      this.detachLayer();
      this.resizeObserver?.disconnect();
      window.removeEventListener("resize", this.resize);
      this.interaction?.removeEventListener("pointerdown", this.onPointerDown);
      this.interaction?.removeEventListener("pointermove", this.onPointerMove);
      this.interaction?.removeEventListener("pointerup", this.onPointerUp);
      this.interaction?.removeEventListener("pointercancel", this.onPointerCancel);
      this.interaction?.removeEventListener("lostpointercapture", this.onPointerCancel);
      this.interaction?.removeEventListener("keydown", this.onKeyDown);
    }
  }
  let v = (0, i.W)({
    interaction: {
      id: "2QsRJ8",
      defaultMessage: [{
        type: 0,
        value: "Drag or use the left and right arrow keys to rotate Earth. Use plus and minus to zoom, Space to pause or play, and Home to reset."
      }]
    }
  });
  function _Component19({
    children: i,
    flushArticleTop: u,
    globeScale: d,
    intro: m
  }) {
    let p = (0, c.f)();
    let h = (0, n.h)();
    let {
      profile: b,
      status: x
    } = (0, n.v)();
    let w = b !== null || x === "error";
    let E = b && h.canUseWebGL() ? h.getShaderQualityLevel() : +(x === "error");
    let A = h.getDpr()[1];
    let L = h.getAntialias();
    let S = (0, r.useRef)(null);
    let N = (0, r.useRef)(null);
    let C = (0, r.useRef)(null);
    let [j, k] = (0, o.f)({});
    let [M, I] = (0, r.useState)(false);
    let [O, T] = (0, r.useState)(false);
    let [_, R] = (0, r.useState)(false);
    let D = (0, r.useId)();
    let {
      reducedMotion: P,
      documentVisible: B
    } = (0, s.f)();
    (0, r.useEffect)(() => {
      if (j && B) {
        I(true);
      }
    }, [j, B]);
    (0, r.useEffect)(() => {
      if (!k.current || !N.current) {
        return;
      }
      let t = new AbortController();
      let r = new g(k.current, N.current, f, d, E === 1 ? 30 : 60, R, C.current ?? undefined);
      S.current = r;
      R(false);
      r.mount();
      if (w && E === 0) {
        r.showFallback();
      }
      if (w && E > 0 && M) {
        e.A(456916).then(({
          createEarthLayer: e
        }) => {
          if (!t.signal.aborted) {
            return e({
              maxSize: E === 1 ? 1536 : E === 2 ? 2048 : 3072,
              maxDpr: A,
              antialias: L,
              intro: m
            }, t.signal);
          }
        }).then(e => {
          if (e) {
            r.setLayer(e);
          }
        }).catch(() => {
          if (!t.signal.aborted) {
            r.showFallback();
          }
        });
      }
      return () => {
        t.abort();
        r.destroy();
        S.current = null;
      };
    }, [k, w, E, A, L, d, m, M]);
    (0, r.useEffect)(() => {
      S.current?.setActive(j && B && !O, P);
    }, [j, B, O, P, E, w, M, A, L, d, m]);
    return <l.f hostRef={k} artworkRef={N} sceneId={D} flushArticleTop={u} constrainHeight={true} fadeArtwork={false} background="#000" playbackControl={_ && !P ? <a.f className="static!" ariaControls={D} isPlaying={!O} onTogglePlayback={() => T(e => !e)} /> : null}>{i}<div ref={C} hidden={true} role="group" tabIndex={0} aria-label={p.formatMessage(v.interaction)} onKeyDown={e => {
        if (!e.altKey && !e.ctrlKey && !e.metaKey) {
          if (e.key === "Home" && !P) {
            T(false);
          }
          if (e.key === " " && !P) {
            e.preventDefault();
            T(e => !e);
          }
        }
      }} className="absolute z-20 cursor-grab touch-pan-y rounded-full outline-none active:cursor-grabbing" /></l.f>;
  }
  e.s(["default", 0, function (e) {
    return <n.g><_Component19 {...e} /></n.g>;
  }], 366040);
}, 712537, e => {
  e.q("/_next/static/immutable/media/terra-earth-fallback.10obj548ps4_e.webp");
}, 687399, 866718, e => {
  "use strict";

  e.s(["y", 0, -5, "S", 0, -40, "s", 0, 4.5, "t", 0, -70, "c", 0, function (e) {
    let t = Math.min(1, Math.max(0, e / 4.5));
    return 160 + -(t ** 3 * (t * (t * 6 - 15) + 10) * 230);
  }], 866718);
  e.s(["t", 0, {
    longitude: -33.959617300197124,
    tilt: 10,
    sunPosition: -70,
    radiance: 0.58,
    zoom: 1 / 1.9,
    clouds: true
  }, "L", 0, 2.5], 687399);
}, 154951, e => {
  "use strict";

  var t = e.i(569976);
  var r = e.i(49585);
  e.s(["f", 0, function () {
    let e = typeof IntersectionObserver !== "undefined";
    let [i, n] = (0, r.f)({
      enabled: e
    });
    return {
      visibilityRef: n,
      isVisible: (0, t.J)() && (!e || i)
    };
  }]);
}, 855384, e => {
  "use strict";

  var t = e.i(138914);
  var r = e.i(299180);
  e.i(724377);
  var i = e.i(138231);
  let n = ({
    hashedExperimentName: e,
    variant: t
  }) => {
    (0, i.r)({
      type: "experiment.exposure",
      hashedExperimentName: e,
      variant: t,
      origin: window.location.origin,
      pathname: window.location.pathname,
      timestamp: Date.now()
    });
  };
  e.s(["f", 0, ({
    hashedExperimentName: e,
    skipAutoExpose: i
  }) => {
    let {
      hashedExperimentAssignments: a,
      enableExposureLogging: l,
      exposedExperimentHashes: s,
      setExperimentExposed: o
    } = (0, r.f)();
    let c = a[e];
    let u = (0, t.useCallback)(() => {
      if (l) {
        n({
          hashedExperimentName: e,
          variant: c ?? 0
        });
      }
    }, [l, e, c]);
    (0, t.useEffect)(() => {
      if (!i && !!l && !s.includes(e)) {
        o(e);
        n({
          hashedExperimentName: e,
          variant: c ?? 0
        });
      }
    }, [i, l, e, s, o, c]);
    return {
      variant: c,
      expose: u
    };
  }], 855384);
}, 568584, 448947, 817125, e => {
  "use strict";

  var t = e.i(138914);
  function r(e, t) {
    let r = ({
      fieldId: e,
      values: r
    }) => r.some(r => t(e, r));
    if (e.match === "all") {
      return e.conditions.every(r);
    } else {
      return e.conditions.some(r);
    }
  }
  function i(e, t, i) {
    let n = new Map(e.map(e => [e.id, e]));
    let a = new Map();
    let l = new Set();
    let s = {};
    let o = e => r(e, (e, t) => c(e) && s[e]?.has(t) === true);
    let c = e => {
      if (a.has(e)) {
        return a.get(e) === true;
      }
      if (l.has(e)) {
        throw Error("Cyclic form visibility");
      }
      l.add(e);
      let r = n.get(e);
      let c = t.visibility[e];
      let u = !!r && (!c || o(c));
      a.set(e, u);
      l.delete(e);
      if (u && r) {
        let t = Object.hasOwn(i, e) ? i[e] : undefined;
        if (!t && r.__typename === "formFieldDropdown") {
          t = new Set([r.options?.[0]?.value ?? ""]);
        }
        if (t && r.options) {
          let i = new Set(r.options.filter(e => !e.isDisabled).map(e => e.value));
          s[e] = new Set([...t].filter(e => i.has(e)));
        }
      }
      return u;
    };
    return {
      visibleFields: e.filter(e => c(e.id)),
      hideSubmit: t.preventSubmission.some(o)
    };
  }
  function n(e) {
    switch (e.type) {
      case "email":
      case "url":
      case "telephone":
        {
          let t = e.type === "telephone" ? "tel" : e.type;
          return {
            type: t,
            inputmode: t,
            autocomplete: t,
            placeholder: e.placeholder
          };
        }
      case "date":
        return {
          type: "date"
        };
      case "family-name":
      case "given-name":
        return {
          type: "text",
          inputmode: "text",
          autocomplete: e.type,
          placeholder: e.placeholder
        };
      default:
        return {
          type: "text",
          inputmode: "text",
          placeholder: e.placeholder,
          pattern: e.pattern,
          patternMismatchErrorMessage: e.patternMismatchErrorMessage
        };
    }
  }
  e.s(["D", 0, i, "H", 0, r], 448947);
  e.s(["f", 0, n], 817125);
  e.s(["f", 0, function (e, r) {
    let [a, l] = (0, t.useState)(null);
    let s = a ?? {};
    let {
      visibleFields: o,
      hideSubmit: c
    } = i(e.map((e, t) => ({
      ...e,
      id: ("id" in e ? e.id : undefined) ?? ("name" in e ? e.name : undefined) ?? `interlude-${t}`
    })), r ?? {
      visibility: {},
      preventSubmission: []
    }, s);
    let u = new Set(o.flatMap(e => "__typename" in e && "fieldGroupIndex" in e ? [e.fieldGroupIndex] : []));
    let d = (0, t.useCallback)(() => l({}), []);
    return {
      conditionalFields: {
        pendingFields: a === null && r ? function (e, t) {
          let r = new Set();
          let i = new Set();
          for (let t of e) {
            if ("name" in t && t.name) {
              if (r.has(t.name)) {
                i.add(t.name);
              }
              r.add(t.name);
            }
          }
          let a = [];
          for (let r of e) {
            if (!("__typename" in r) || r.__typename !== "formFieldText" && r.__typename !== "formFieldTextArea") {
              continue;
            }
            let {
              name: e,
              id: l = e
            } = r;
            if (t.has(l) || i.has(e)) {
              continue;
            }
            let s = r.__typename === "formFieldTextArea" ? "textarea" : n(r).type;
            a.push({
              name: e,
              renderKey: l,
              type: s,
              hidden: true
            });
          }
          return a;
        }(e, new Set(o.map(e => e.id))) : [],
        selections: a,
        setSelections: l
      },
      visibleFields: o.filter(e => !("type" in e) || e.type !== "interlude" || e.fieldGroupIndex === undefined || u.has(e.fieldGroupIndex)),
      hasAnswer: (e, t) => o.some(r => "name" in r && r.name === e && s[r.id]?.has(t)),
      hideSubmit: c,
      resetConditionalFields: d
    };
  }], 568584);
}, 242808, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(138914);
  var i = e.i(610963);
  e.s(["f", 0, function ({
    formRef: e
  }) {
    let [n, a] = (0, r.useState)({});
    let l = (0, r.useCallback)(r => r.flatMap((r, l) => {
      if (r.__typename !== "formFieldGroup") {
        return r;
      }
      let s = Math.min(n[l] ?? 1, r.fields.length);
      let o = r.fields.slice(0, s).map(e => ({
        ...e,
        fieldGroupIndex: l
      }));
      if (s >= r.fields.length) {
        return o;
      }
      let c = r.fields[s];
      let u = "name" in c ? c.name : undefined;
      if (o.length === 0) {
        return o;
      } else {
        return [...o, {
          type: "interlude",
          fieldGroupIndex: l,
          className: "col-span-2 w-fit",
          children: <i.default variant="primary-button" onClick={() => {
            a(e => ({
              ...e,
              [l]: Math.min((e[l] ?? 1) + 1, r.fields.length)
            }));
            setTimeout(() => {
              if (!u) {
                return;
              }
              let t = e.current?.elements.namedItem(u);
              if (t instanceof HTMLElement) {
                t.focus();
              }
            });
          }} type="button">{r.buttonLabel}</i.default>
        }];
      }
    }), [e, n]);
    return {
      resetFormFieldGroups: (0, r.useCallback)(() => a({}), []),
      updateFormFieldsWithGroups: l
    };
  }]);
}, 332346, e => {
  "use strict";

  let t;
  var r = e.i(138914);
  e.s(["f", 0, function (e = true) {
    let [i, n] = (0, r.useState)(false);
    let [a, l] = (0, r.useState)(false);
    (0, r.useEffect)(() => {
      if (e) {
        let e;
        let r;
        let i;
        let a;
        let s;
        let o;
        return (t ??= (e = new Set(), r = typeof window.requestAnimationFrame == "function" && typeof window.cancelAnimationFrame == "function", i = {
          reducedMotion: true,
          documentVisible: document.visibilityState === "visible"
        }, a = t => {
          if (t.reducedMotion !== i.reducedMotion || t.documentVisible !== i.documentVisible) {
            i = t;
            e.forEach(e => e(i));
          }
        }, s = function (e) {
          let t;
          let r = () => {
            let e = t;
            t = undefined;
            try {
              e?.();
            } catch {}
          };
          try {
            if (typeof window.matchMedia != "function") {
              e(true);
              return r;
            }
            let i = window.matchMedia("(prefers-reduced-motion: reduce)");
            let n = window.matchMedia("(prefers-reduced-motion: no-preference)");
            let a = () => e(i.matches || !n.matches);
            if (typeof i.addEventListener == "function" && typeof i.removeEventListener == "function") {
              t = () => i.removeEventListener("change", a);
              i.addEventListener("change", a);
            } else {
              if (typeof i.addListener != "function" || typeof i.removeListener != "function") {
                e(true);
                return r;
              }
              t = () => i.removeListener(a);
              i.addListener(a);
            }
            a();
          } catch {
            r();
            e(true);
          }
          return r;
        }(e => a({
          ...i,
          reducedMotion: !r || e
        })), o = () => a({
          ...i,
          documentVisible: document.visibilityState === "visible"
        }), document.addEventListener("visibilitychange", o), {
          subscribe: r => {
            e.add(r);
            r(i);
            return () => {
              e.delete(r);
              if (!e.size) {
                s();
                document.removeEventListener("visibilitychange", o);
                t = undefined;
              }
            };
          }
        })).subscribe(e => {
          n(e.reducedMotion);
          l(e.documentVisible);
        });
      }
    }, [e]);
    return {
      motionPaused: i,
      reducedMotion: i,
      documentVisible: a
    };
  }]);
}, 78877, e => {
  "use strict";

  var t = e.i(138914);
  e.s(["f", 0, function (e, r) {
    (0, t.useEffect)(() => {
      if (!e) {
        return;
      }
      let t = window.scrollY;
      let i = e => {
        let i = r && e.target instanceof Element ? e.target.closest(r) : null;
        if (!i || !(i.scrollHeight > i.clientHeight)) {
          e.preventDefault();
          e.stopPropagation();
          window.scrollTo(0, t);
        }
      };
      let n = e => {
        if (![32, 33, 34, 35, 36, 37, 38, 39, 40].includes(e.keyCode)) {
          return;
        }
        let t = e.target;
        if (!r || !(t instanceof Element) || !t.closest(r)) {
          e.preventDefault();
        }
      };
      window.addEventListener("wheel", i, {
        passive: false
      });
      window.addEventListener("touchmove", i, {
        passive: false
      });
      window.addEventListener("keydown", n, {
        passive: false
      });
      return () => {
        window.removeEventListener("wheel", i);
        window.removeEventListener("touchmove", i);
        window.removeEventListener("keydown", n);
      };
    }, [e, r]);
  }]);
}, 536081, e => {
  "use strict";

  let t;
  var r = e.i(463675);
  var i = e.i(309989);
  var n = e.i(138914);
  var a = e.i(595364);
  var l = e.i(485638);
  let s = () => {
    t ||= new r.f();
    return t;
  };
  e.s(["f", 0, ({
    enabled: e = true
  } = {}) => {
    let t = (e => {
      let {
        path: t
      } = (0, l.t)(e.split(/[?#]/)[0]);
      return `${t.replace(/\/+$/, "")}/`;
    })((0, a.U)());
    let [r] = (0, n.useState)(s);
    (0, n.useEffect)(() => {
      r.mount();
      return () => r.unmount();
    }, [r]);
    let {
      data: o
    } = (0, i.f)({
      queryKey: ["form-conversion", t],
      enabled: e,
      staleTime: Infinity,
      retry: false,
      retryOnMount: false,
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      queryFn: async () => {
        let e = new AbortController();
        let r = setTimeout(() => e.abort(), 5000);
        try {
          let r = await fetch(`/backend/form-conversion/?${new URLSearchParams({
            path: t
          })}`, {
            signal: e.signal
          });
          if (!r.ok) {
            throw Error("Form conversion configuration is unavailable");
          }
          let i = await r.json();
          if (i && typeof i == "object" && "conversionEvent" in i && (i.conversionEvent === "enterprise-form-fill" || i.conversionEvent === null)) {
            return i.conversionEvent;
          }
          throw Error("Invalid form conversion configuration");
        } finally {
          clearTimeout(r);
        }
      }
    }, r);
    return o;
  }], 536081);
}, 469352, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(388997);
  var i = e.i(265552);
  var n = e.i(555771);
  var a = e.i(7284);
  var l = e.i(453214);
  var s = e.i(385814);
  var o = e.i(895933);
  var c = e.i(157997);
  var u = e.i(817125);
  function d(e, r, i = false) {
    let n = (0, s.D)(e.data.uri);
    if (n) {
      return <l.default href={n} external={i || undefined} className="border-b border-primary-44 hover:opacity-70">{r}</l.default>;
    } else {
      return r;
    }
  }
  function m(e) {
    let t = (0, c.R)(e);
    return {
      ...t,
      renderNode: {
        ...t.renderNode,
        [n.INLINES.HYPERLINK]: (e, t) => d(e, t)
      }
    };
  }
  e.s(["M", 0, m, "r", 0, (e, t) => {
    if ((0, o.f)(e) === "surnameFirst") {
      let e = t.findIndex(e => "__typename" in e && e.__typename === "formFieldText" && e.type === "given-name");
      let r = t.findIndex(e => "__typename" in e && e.__typename === "formFieldText" && e.type === "family-name");
      if (e !== -1 && r !== -1) {
        [t[e], t[r]] = [t[r], t[e]];
      }
    }
    return t;
  }, "V", 0, function (e, t) {
    return "autocomplete" in e && e.autocomplete === t;
  }, "c", 0, ({
    field: e,
    effectiveLocale: l,
    halfWidthClassName: s = "@md:col-span-1"
  }) => {
    let o = m(l);
    if (o.renderNode) {
      let e = "group-not-first:mt-16";
      let r = "group-not-first:mt-6";
      o.renderNode = {
        ...o.renderNode,
        [n.BLOCKS.HEADING_1]: (r, i) => <h1 className={(0, a.q)("text-h1", e)}>{i}</h1>,
        [n.BLOCKS.HEADING_2]: (r, i) => <h2 className={(0, a.q)("text-h2", e)}>{i}</h2>,
        [n.BLOCKS.HEADING_3]: (r, i) => <h3 className={(0, a.q)("text-h3", e)}>{i}</h3>,
        [n.BLOCKS.HEADING_4]: (e, i) => <h4 className={(0, a.q)("text-h4", r)}>{i}</h4>,
        [n.BLOCKS.HEADING_5]: (e, i) => <h5 className={(0, a.q)("text-h5", r)}>{i}</h5>,
        [n.BLOCKS.HEADING_6]: (e, r) => <p className="text-p1">{r}</p>,
        [n.BLOCKS.PARAGRAPH]: (e, r) => <p className="text-p2 not-first:mt-2">{r}</p>,
        [n.BLOCKS.UL_LIST]: (e, r) => <ul className="ms-4 list-disc text-p2">{r}</ul>,
        [n.BLOCKS.OL_LIST]: (e, r) => <ol className="ms-4 list-decimal text-p2">{r}</ol>
      };
    }
    if (e.__typename === "localizedRichText") {
      return {
        type: "interlude",
        children: <div>{(0, i.documentToReactComponents)(e.richText, o)}</div>,
        className: "col-span-2"
      };
    }
    let c = {
      ...o,
      renderNode: {
        ...o.renderNode,
        [n.BLOCKS.PARAGRAPH]: (e, r) => <t.Fragment>{r}</t.Fragment>
      }
    };
    let f = {
      ...c,
      renderNode: {
        ...c.renderNode,
        [n.INLINES.HYPERLINK]: (e, t) => d(e, t, true)
      }
    };
    let p = e => typeof e == "string" ? e : (0, r.documentToPlainTextString)(e);
    let h = (e, t = false) => {
      if (typeof e == "string" || !e) {
        return;
      }
      let r = e;
      if (t && p(e).endsWith("*")) {
        let t = (r = structuredClone(e)).content.at(-1);
        let i = t?.content.at(-1);
        if (i?.nodeType === "text") {
          i.value = i.value.slice(0, -1);
        }
      }
      return (0, i.documentToReactComponents)(r, c);
    };
    let g = {
      renderKey: e.id,
      name: e.name,
      ...("hideLabel" in e && {
        hideLabel: e.hideLabel
      }),
      label: e.label === undefined ? undefined : p(e.label),
      ...(typeof e.label != "string" ? {
        labelContent: h(e.label, true)
      } : {}),
      subLabel: e.subLabel ? p(e.subLabel) : undefined,
      ...(e.subLabel && typeof e.subLabel != "string" ? {
        subLabelContent: h(e.subLabel)
      } : {}),
      helpText: e.helpText ? (0, i.documentToReactComponents)(e.helpText, o) : undefined,
      required: e.required,
      className: (0, a.q)("col-span-2", "width" in e && e.width === "half-width" && s)
    };
    switch (e.__typename) {
      case "formFieldText":
        return {
          ...g,
          ...(0, u.f)(e)
        };
      case "formFieldTextArea":
        return {
          ...g,
          type: "textarea",
          maxLength: e.maxLength,
          rows: e.rows,
          placeholder: e.placeholder
        };
      case "formFieldRadio":
        return {
          ...g,
          type: "radio",
          options: e.options.map(e => ({
            label: p(e.label),
            ...(typeof e.label != "string" ? {
              labelContent: (0, i.documentToReactComponents)(e.label, f)
            } : {}),
            value: e.value
          }))
        };
      case "formFieldCheckbox":
        return {
          ...g,
          type: "checkbox",
          maxSelections: e.maxSelections,
          options: e.options.map(e => ({
            label: p(e.label),
            ...(typeof e.label != "string" ? {
              labelContent: (0, i.documentToReactComponents)(e.label, f)
            } : {}),
            value: e.value
          }))
        };
      case "formFieldDropdown":
        {
          let t = e.options[0]?.value ?? "";
          return {
            ...g,
            type: "select",
            defaultValue: t,
            options: e.options.map(e => ({
              label: e.label,
              value: e.value ?? "",
              disabled: e.isDisabled
            }))
          };
        }
      case "formFieldFile":
        return {
          ...g,
          type: "file",
          accept: e.accept,
          sizeLimit: e.sizeLimit
        };
    }
  }]);
}, 895933, e => {
  "use strict";

  let t = ["hu", "ja", "km", "ko", "mn", "vi", "yue", "zh"];
  e.s(["f", 0, function (e) {
    let r = e.split("-")[0];
    if (t.includes(r)) {
      return "surnameFirst";
    } else {
      return "givenFirst";
    }
  }]);
}, 390330, e => {
  "use strict";

  let t = ["https://cdn.openai.com", "https://gpt5-coding-examples.vercel.app", "https://docs.google.com", "https://player.twitch.tv", "https://player.vimeo.com", "https://vimeo.com", "https://www.youtube.com", "https://m.youtube.com", "https://youtu.be", "https://www.youtube-nocookie.com", "https://w.soundcloud.com", "https://tidal-rush-paradise-gp.skirano.chatgpt.site"];
  let r = /^https:\/\/.+\.openai\.chatgpt\.site$/;
  e.s(["f", 0, e => {
    let i;
    if (!e) {
      return false;
    }
    try {
      i = new URL(e);
    } catch {
      return false;
    }
    let n = i.protocol.toLowerCase();
    let a = i.hostname.toLowerCase().replace(/\.+$/, "");
    let l = `${n}//${a}${i.port ? `:${i.port}` : ""}`;
    return t.includes(l) || r.test(l);
  }]);
}, 388997, (e, t, r) => {
  "use strict";

  var i;
  var n;
  var a;
  var l;
  var s;
  var o;
  var c;
  var u;
  var d;
  var m;
  var f;
  var p;
  var h = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : e.g;
  var g = {};
  var v = {};
  Object.defineProperty(v, "__esModule", {
    value: true
  });
  v.BLOCKS = undefined;
  (i = m || (v.BLOCKS = m = {})).DOCUMENT = "document";
  i.PARAGRAPH = "paragraph";
  i.HEADING_1 = "heading-1";
  i.HEADING_2 = "heading-2";
  i.HEADING_3 = "heading-3";
  i.HEADING_4 = "heading-4";
  i.HEADING_5 = "heading-5";
  i.HEADING_6 = "heading-6";
  i.OL_LIST = "ordered-list";
  i.UL_LIST = "unordered-list";
  i.LIST_ITEM = "list-item";
  i.HR = "hr";
  i.QUOTE = "blockquote";
  i.EMBEDDED_ENTRY = "embedded-entry-block";
  i.EMBEDDED_ASSET = "embedded-asset-block";
  i.EMBEDDED_RESOURCE = "embedded-resource-block";
  i.TABLE = "table";
  i.TABLE_ROW = "table-row";
  i.TABLE_CELL = "table-cell";
  i.TABLE_HEADER_CELL = "table-header-cell";
  var y = {};
  Object.defineProperty(y, "__esModule", {
    value: true
  });
  y.INLINES = undefined;
  (n = f || (y.INLINES = f = {})).ASSET_HYPERLINK = "asset-hyperlink";
  n.EMBEDDED_ENTRY = "embedded-entry-inline";
  n.EMBEDDED_RESOURCE = "embedded-resource-inline";
  n.ENTRY_HYPERLINK = "entry-hyperlink";
  n.HYPERLINK = "hyperlink";
  n.RESOURCE_HYPERLINK = "resource-hyperlink";
  var b = {};
  Object.defineProperty(b, "__esModule", {
    value: true
  });
  b.MARKS = undefined;
  (a = p || (b.MARKS = p = {})).BOLD = "bold";
  a.ITALIC = "italic";
  a.UNDERLINE = "underline";
  a.CODE = "code";
  a.SUPERSCRIPT = "superscript";
  a.SUBSCRIPT = "subscript";
  a.STRIKETHROUGH = "strikethrough";
  var x = {};
  s = h && h.__spreadArray || function (e, t, r) {
    if (r || arguments.length == 2) {
      var i;
      for (var n = 0, a = t.length; n < a; n++) {
        if (!!i || !(n in t)) {
          i ||= Array.prototype.slice.call(t, 0, n);
          i[n] = t[n];
        }
      }
    }
    return e.concat(i || Array.prototype.slice.call(t));
  };
  Object.defineProperty(x, "__esModule", {
    value: true
  });
  x.V1_MARKS = x.V1_NODE_TYPES = x.TEXT_CONTAINERS = x.HEADINGS = x.CONTAINERS = x.VOID_BLOCKS = x.TABLE_BLOCKS = x.LIST_ITEM_BLOCKS = x.TOP_LEVEL_BLOCKS = undefined;
  x.TOP_LEVEL_BLOCKS = [v.BLOCKS.PARAGRAPH, v.BLOCKS.HEADING_1, v.BLOCKS.HEADING_2, v.BLOCKS.HEADING_3, v.BLOCKS.HEADING_4, v.BLOCKS.HEADING_5, v.BLOCKS.HEADING_6, v.BLOCKS.OL_LIST, v.BLOCKS.UL_LIST, v.BLOCKS.HR, v.BLOCKS.QUOTE, v.BLOCKS.EMBEDDED_ENTRY, v.BLOCKS.EMBEDDED_ASSET, v.BLOCKS.EMBEDDED_RESOURCE, v.BLOCKS.TABLE];
  x.LIST_ITEM_BLOCKS = [v.BLOCKS.PARAGRAPH, v.BLOCKS.HEADING_1, v.BLOCKS.HEADING_2, v.BLOCKS.HEADING_3, v.BLOCKS.HEADING_4, v.BLOCKS.HEADING_5, v.BLOCKS.HEADING_6, v.BLOCKS.OL_LIST, v.BLOCKS.UL_LIST, v.BLOCKS.HR, v.BLOCKS.QUOTE, v.BLOCKS.EMBEDDED_ENTRY, v.BLOCKS.EMBEDDED_ASSET, v.BLOCKS.EMBEDDED_RESOURCE];
  x.TABLE_BLOCKS = [v.BLOCKS.TABLE, v.BLOCKS.TABLE_ROW, v.BLOCKS.TABLE_CELL, v.BLOCKS.TABLE_HEADER_CELL];
  x.VOID_BLOCKS = [v.BLOCKS.HR, v.BLOCKS.EMBEDDED_ENTRY, v.BLOCKS.EMBEDDED_ASSET, v.BLOCKS.EMBEDDED_RESOURCE];
  (l = {})[v.BLOCKS.OL_LIST] = [v.BLOCKS.LIST_ITEM];
  l[v.BLOCKS.UL_LIST] = [v.BLOCKS.LIST_ITEM];
  l[v.BLOCKS.LIST_ITEM] = x.LIST_ITEM_BLOCKS;
  l[v.BLOCKS.QUOTE] = [v.BLOCKS.PARAGRAPH];
  l[v.BLOCKS.TABLE] = [v.BLOCKS.TABLE_ROW];
  l[v.BLOCKS.TABLE_ROW] = [v.BLOCKS.TABLE_CELL, v.BLOCKS.TABLE_HEADER_CELL];
  l[v.BLOCKS.TABLE_CELL] = [v.BLOCKS.PARAGRAPH, v.BLOCKS.UL_LIST, v.BLOCKS.OL_LIST];
  l[v.BLOCKS.TABLE_HEADER_CELL] = [v.BLOCKS.PARAGRAPH];
  x.CONTAINERS = l;
  x.HEADINGS = [v.BLOCKS.HEADING_1, v.BLOCKS.HEADING_2, v.BLOCKS.HEADING_3, v.BLOCKS.HEADING_4, v.BLOCKS.HEADING_5, v.BLOCKS.HEADING_6];
  x.TEXT_CONTAINERS = s([v.BLOCKS.PARAGRAPH], x.HEADINGS, true);
  x.V1_NODE_TYPES = [v.BLOCKS.DOCUMENT, v.BLOCKS.PARAGRAPH, v.BLOCKS.HEADING_1, v.BLOCKS.HEADING_2, v.BLOCKS.HEADING_3, v.BLOCKS.HEADING_4, v.BLOCKS.HEADING_5, v.BLOCKS.HEADING_6, v.BLOCKS.OL_LIST, v.BLOCKS.UL_LIST, v.BLOCKS.LIST_ITEM, v.BLOCKS.HR, v.BLOCKS.QUOTE, v.BLOCKS.EMBEDDED_ENTRY, v.BLOCKS.EMBEDDED_ASSET, y.INLINES.HYPERLINK, y.INLINES.ENTRY_HYPERLINK, y.INLINES.ASSET_HYPERLINK, y.INLINES.EMBEDDED_ENTRY, "text"];
  x.V1_MARKS = [b.MARKS.BOLD, b.MARKS.CODE, b.MARKS.ITALIC, b.MARKS.UNDERLINE];
  var w = {};
  Object.defineProperty(w, "__esModule", {
    value: true
  });
  var E = {};
  Object.defineProperty(E, "__esModule", {
    value: true
  });
  var A = {};
  Object.defineProperty(A, "__esModule", {
    value: true
  });
  A.EMPTY_DOCUMENT = undefined;
  A.EMPTY_DOCUMENT = {
    nodeType: v.BLOCKS.DOCUMENT,
    data: {},
    content: [{
      nodeType: v.BLOCKS.PARAGRAPH,
      data: {},
      content: [{
        nodeType: "text",
        value: "",
        marks: [],
        data: {}
      }]
    }]
  };
  var L = {};
  function S(e, t) {
    for (var r = 0, i = Object.keys(e); r < i.length; r++) {
      if (t === e[i[r]]) {
        return true;
      }
    }
    return false;
  }
  Object.defineProperty(L, "__esModule", {
    value: true
  });
  L.isInline = function (e) {
    return S(y.INLINES, e.nodeType);
  };
  L.isBlock = function (e) {
    return S(v.BLOCKS, e.nodeType);
  };
  L.isText = function (e) {
    return e.nodeType === "text";
  };
  var N = {};
  Object.defineProperty(N, "__esModule", {
    value: true
  });
  N.getSchemaWithNodeType = function (e) {
    try {
      throw Error(`Could not dynamically require "./generated/${e}.json". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.`);
    } catch (t) {
      throw Error(`Schema for nodeType "${e}" was not found.`);
    }
  };
  o = h && h.__createBinding || (Object.create ? function (e, t, r, i = r) {
    var n = Object.getOwnPropertyDescriptor(t, r);
    if (!n || ("get" in n ? !t.__esModule : n.writable || n.configurable)) {
      n = {
        enumerable: true,
        get: function () {
          return t[r];
        }
      };
    }
    Object.defineProperty(e, i, n);
  } : function (e, t, r, i = r) {
    e[i] = t[r];
  });
  c = h && h.__setModuleDefault || (Object.create ? function (e, t) {
    Object.defineProperty(e, "default", {
      enumerable: true,
      value: t
    });
  } : function (e, t) {
    e.default = t;
  });
  u = h && h.__exportStar || function (e, t) {
    for (var r in e) {
      if (r !== "default" && !Object.prototype.hasOwnProperty.call(t, r)) {
        o(t, e, r);
      }
    }
  };
  d = h && h.__importStar || function (e) {
    if (e && e.__esModule) {
      return e;
    }
    var t = {};
    if (e != null) {
      for (var r in e) {
        if (r !== "default" && Object.prototype.hasOwnProperty.call(e, r)) {
          o(t, e, r);
        }
      }
    }
    c(t, e);
    return t;
  };
  Object.defineProperty(g, "__esModule", {
    value: true
  });
  g.getSchemaWithNodeType = g.helpers = g.EMPTY_DOCUMENT = g.MARKS = g.INLINES = g.BLOCKS = undefined;
  Object.defineProperty(g, "BLOCKS", {
    enumerable: true,
    get: function () {
      return v.BLOCKS;
    }
  });
  Object.defineProperty(g, "INLINES", {
    enumerable: true,
    get: function () {
      return y.INLINES;
    }
  });
  Object.defineProperty(g, "MARKS", {
    enumerable: true,
    get: function () {
      return b.MARKS;
    }
  });
  u(x, g);
  u(w, g);
  u(E, g);
  Object.defineProperty(g, "EMPTY_DOCUMENT", {
    enumerable: true,
    get: function () {
      return A.EMPTY_DOCUMENT;
    }
  });
  g.helpers = d(L);
  Object.defineProperty(g, "getSchemaWithNodeType", {
    enumerable: true,
    get: function () {
      return N.getSchemaWithNodeType;
    }
  });
  r.documentToPlainTextString = function e(t, r = " ") {
    if (t && t.content && Array.isArray(t.content)) {
      return t.content.reduce(function (i, n, a) {
        if (g.helpers.isText(n)) {
          l = n.value;
        } else if ((g.helpers.isBlock(n) || g.helpers.isInline(n)) && !(l = e(n, r)).length) {
          return i;
        }
        var l;
        var s = t.content[a + 1];
        return i + l + (s && g.helpers.isBlock(s) ? r : "");
      }, "");
    } else {
      return "";
    }
  };
}, 958361, e => {
  "use strict";

  class t {
    constructor(e) {
      this.stop = () => this.runAll("stop");
      this.animations = e.filter(Boolean);
    }
    get finished() {
      return Promise.all(this.animations.map(e => e.finished));
    }
    getAll(e) {
      return this.animations[0][e];
    }
    setAll(e, t) {
      for (let r = 0; r < this.animations.length; r++) {
        this.animations[r][e] = t;
      }
    }
    attachTimeline(e) {
      let t = this.animations.map(t => t.attachTimeline(e));
      return () => {
        t.forEach((e, t) => {
          if (e) {
            e();
          }
          this.animations[t].stop();
        });
      };
    }
    get time() {
      return this.getAll("time");
    }
    set time(e) {
      this.setAll("time", e);
    }
    get speed() {
      return this.getAll("speed");
    }
    set speed(e) {
      this.setAll("speed", e);
    }
    get state() {
      return this.getAll("state");
    }
    get startTime() {
      return this.getAll("startTime");
    }
    get duration() {
      return r(this.animations, "duration");
    }
    get iterationDuration() {
      return r(this.animations, "iterationDuration");
    }
    runAll(e) {
      this.animations.forEach(t => t[e]());
    }
    play() {
      this.runAll("play");
    }
    pause() {
      this.runAll("pause");
    }
    cancel() {
      this.runAll("cancel");
    }
    complete() {
      this.runAll("complete");
    }
  }
  function r(e, t) {
    let r = 0;
    for (let i = 0; i < e.length; i++) {
      let n = e[i][t];
      if (n !== null && n > r) {
        r = n;
      }
    }
    return r;
  }
  class i extends t {
    then(e, t) {
      return this.finished.finally(e).then(() => {});
    }
  }
  var n = e.i(926935);
  var a = e.i(964355);
  var l = e.i(753584);
  var s = e.i(350764);
  var o = e.i(931224);
  var c = e.i(430142);
  var u = e.i(219084);
  var d = e.i(998809);
  var m = e.i(470934);
  var f = e.i(633836);
  var p = e.i(725542);
  var h = e.i(991388);
  var g = e.i(748172);
  function v(e, t) {
    var r;
    let i;
    if ((0, g.f)(e)) {
      return e[r = e.length, ((t - 0) % (i = r - 0) + i) % i + 0];
    } else {
      return e;
    }
  }
  var y = e.i(488133);
  function b(e) {
    return typeof e == "object" && !Array.isArray(e);
  }
  function x(e, t, r, i) {
    if (e == null) {
      return [];
    } else if (typeof e == "string" && b(t)) {
      return (0, y.f)(e, r, i);
    } else if (e instanceof NodeList) {
      return Array.from(e);
    } else if (Array.isArray(e)) {
      return e.filter(e => e != null);
    } else {
      return [e];
    }
  }
  function w(e, t, r, i) {
    if (typeof t == "number") {
      return t;
    } else if (t.startsWith("-") || t.startsWith("+")) {
      return Math.max(0, e + parseFloat(t));
    } else if (t === "<") {
      return r;
    } else if (t.startsWith("<")) {
      return Math.max(0, r + parseFloat(t.slice(1)));
    } else {
      return i.get(t) ?? e;
    }
  }
  var E = e.i(341330);
  function A(e, t) {
    if (e.at !== t.at) {
      return e.at - t.at;
    } else if (e.value === null) {
      return 1;
    } else if (t.value === null) {
      return -1;
    } else {
      return 0;
    }
  }
  function L(e, t) {
    if (!t.has(e)) {
      t.set(e, {});
    }
    return t.get(e);
  }
  function S(e, t) {
    t[e] ||= [];
    return t[e];
  }
  let N = e => typeof e == "number";
  let C = e => e.every(N);
  var j = e.i(659367);
  var k = e.i(323482);
  var M = e.i(900332);
  var I = e.i(170899);
  var O = e.i(359569);
  var T = e.i(488257);
  var _ = e.i(882979);
  var R = e.i(686968);
  var D = e.i(481103);
  class P extends D.F {
    constructor() {
      super(...arguments);
      this.type = "object";
    }
    readValueFromInstance(e, t) {
      if (t in e) {
        let r = e[t];
        if (typeof r == "string" || typeof r == "number") {
          return r;
        }
      }
    }
    getBaseTargetFromProps() {}
    removeValueFromRenderState(e, t) {
      delete t.output[e];
    }
    measureInstanceViewportBox() {
      return (0, R.J)();
    }
    build(e, t) {
      Object.assign(e.output, t);
    }
    renderInstance(e, {
      output: t
    }) {
      Object.assign(e, t);
    }
    sortInstanceNodePosition() {
      return 0;
    }
  }
  function B(e) {
    let t = {
      presenceContext: null,
      props: {},
      visualState: {
        renderState: {
          transform: {},
          transformOrigin: {},
          style: {},
          vars: {},
          attrs: {}
        },
        latestValues: {}
      }
    };
    let r = (0, I.f)(e) && !(0, O.f)(e) ? new T.f(t) : new _.f(t);
    r.mount(e);
    k.f.set(e, r);
  }
  function q(e) {
    let t = new P({
      presenceContext: null,
      props: {},
      visualState: {
        renderState: {
          output: {}
        },
        latestValues: {}
      }
    });
    t.mount(e);
    k.f.set(e, t);
  }
  function K(e, t, r, i) {
    let n = [];
    if ((0, s.f)(e) || typeof e == "number" || typeof e == "string" && !b(t)) {
      n.push((0, j.f)(e, b(t) && t.default || t, r && r.default || r));
    } else {
      if (e == null) {
        return n;
      }
      let a = x(e, t, i);
      let l = a.length;
      (0, p.k)(!!l, "No valid elements provided.", "no-valid-elements");
      for (let e = 0; e < l; e++) {
        let i = a[e];
        let s = i instanceof Element ? B : q;
        if (!k.f.has(i)) {
          s(i);
        }
        let o = k.f.get(i);
        let c = {
          ...r
        };
        if ("delay" in c && typeof c.delay == "function") {
          c.delay = c.delay(e, l);
        }
        n.push(...(0, M.f)(o, {
          ...t,
          transition: c
        }, {}));
      }
    }
    return n;
  }
  let F = function (e = {}) {
    let {
      scope: t,
      reduceMotion: r,
      skipAnimations: g
    } = e;
    return function (e, y, b) {
      var N;
      let j;
      let k = [];
      let M = {};
      if (r !== undefined) {
        M.reduceMotion = r;
      }
      if (g !== undefined) {
        M.skipAnimations = g;
      }
      if (Array.isArray(e) && e.some(Array.isArray)) {
        let r;
        let {
          onComplete: i,
          ...g
        } = y || {};
        if (typeof i == "function") {
          j = i;
        }
        N = {
          ...M,
          ...g
        };
        r = [];
        (function (e, {
          defaultTransition: t = {},
          ...r
        } = {}, i, a) {
          let l = t.duration || 0.3;
          let g = new Map();
          let y = new Map();
          let b = {};
          let N = new Map();
          let j = 0;
          let k = 0;
          let M = 0;
          for (let r = 0; r < e.length; r++) {
            let m = e[r];
            if (typeof m == "string") {
              N.set(m, k);
              continue;
            }
            if (!Array.isArray(m)) {
              N.set(m.name, w(k, m.at, j, N));
              continue;
            }
            let [g, A, T = {}] = m;
            if (T.at !== undefined) {
              k = w(k, T.at, j, N);
            }
            let _ = 0;
            let R = (e, r, i, s = 0, m = 0) => {
              var g;
              let y = Array.isArray(g = e) ? g : [g];
              let {
                delay: b = 0,
                times: x = (0, o.f)(y),
                type: w = t.type || "keyframes",
                repeat: A,
                repeatType: L,
                repeatDelay: S = 0,
                ...N
              } = r;
              let {
                ease: j = t.ease || "easeOut",
                duration: I
              } = r;
              let O = typeof b == "function" ? b(s, m) : b;
              let T = y.length;
              let R = (0, c.f)(w) ? w : a?.[w || "keyframes"];
              if (T <= 2 && R) {
                let e = 100;
                if (T === 2 && C(y)) {
                  e = Math.abs(y[1] - y[0]);
                }
                let r = {
                  ...t,
                  ...N
                };
                if (I !== undefined) {
                  r.duration = (0, f.Z)(I);
                }
                let i = (0, u.f)(r, e, R);
                j = i.ease;
                I = i.duration;
              }
              I ??= l;
              let D = k + O;
              if (x.length === 1 && x[0] === 0) {
                x[1] = 1;
              }
              let P = x.length - y.length;
              if (P > 0) {
                (0, d.f)(x, P);
              }
              if (y.length === 1) {
                y.unshift(null);
              }
              if (A) {
                (0, p.w)(A < 20, `Sequence segments can't repeat ${A} times — ignoring repeat option. Use a value below 20 or apply repeat at the sequence level instead.`);
              }
              if (A && A < 20) {
                let e = I > 0 ? S / I : 0;
                I = I * (A + 1) + S * A;
                let t = [...y];
                let r = [...x];
                let i = [...(j = Array.isArray(j) ? [...j] : [j])];
                let n = L === "reverse" || L === "mirror";
                let a = t;
                let l = i;
                if (n) {
                  a = [...t].reverse();
                  if (L === "reverse") {
                    l = [...i].reverse().map(e => typeof e == "function" ? (0, h.f)(e) : e);
                  }
                }
                for (let s = 0; s < A; s++) {
                  let o = n && s % 2 == 0;
                  let c = o ? a : t;
                  let u = o ? l : i;
                  let d = (s + 1) * (1 + e);
                  if (e > 0) {
                    y.push(y[y.length - 1]);
                    x.push(d);
                    j.push("linear");
                  }
                  y.push(...c);
                  for (let e = 0; e < c.length; e++) {
                    x.push(r[e] + d);
                    j.push(e === 0 ? "linear" : v(u, e - 1));
                  }
                }
                (function (e, t, r = 0) {
                  let i = t + 1 + t * r;
                  for (let t = 0; t < e.length; t++) {
                    e[t] = e[t] / i;
                  }
                })(x, A, e);
              }
              let B = D + I;
              (function (e, t, r, i, a, l) {
                for (let t = 0; t < e.length; t++) {
                  let r = e[t];
                  if (r.at > a && r.at < l) {
                    (0, n.i)(e, r);
                    t--;
                  }
                }
                for (let n = 0; n < t.length; n++) {
                  e.push({
                    value: t[n],
                    at: (0, E.f)(a, l, i[n]),
                    easing: v(r, n)
                  });
                }
              })(i, y, j, x, D, B);
              _ = Math.max(O + I, _);
              M = Math.max(B, M);
            };
            if ((0, s.f)(g)) {
              R(A, T, S("default", L(g, y)));
            } else {
              let e = x(g, A, i, b);
              let t = e.length;
              for (let r = 0; r < t; r++) {
                let i = L(e[r], y);
                for (let e in A) {
                  var I;
                  var O;
                  R(A[e], (I = T, O = e, I && I[O] ? {
                    ...I,
                    ...I[O]
                  } : {
                    ...I
                  }), S(e, i), r, t);
                }
              }
            }
            j = k;
            k += _;
          }
          y.forEach((e, i) => {
            for (let n in e) {
              let a = e[n];
              a.sort(A);
              let l = [];
              let s = [];
              let o = [];
              for (let e = 0; e < a.length; e++) {
                let {
                  at: t,
                  value: r,
                  easing: i
                } = a[e];
                l.push(r);
                s.push((0, m.f)(0, M, t));
                o.push(i || "easeOut");
              }
              if (s[0] !== 0) {
                s.unshift(0);
                l.unshift(l[0]);
                o.unshift("easeInOut");
              }
              if (s[s.length - 1] !== 1) {
                s.push(1);
                l.push(null);
              }
              if (!g.has(i)) {
                g.set(i, {
                  keyframes: {},
                  transition: {}
                });
              }
              let c = g.get(i);
              c.keyframes[n] = l;
              let {
                type: u,
                ...d
              } = t;
              c.transition[n] = {
                ...d,
                duration: M,
                ease: o,
                times: s,
                ...r
              };
            }
          });
          return g;
        })(e.map(e => {
          if (Array.isArray(e) && typeof e[0] == "function") {
            let t = e[0];
            let r = (0, a.o)(0);
            r.on("change", t);
            if (e.length === 1) {
              return [r, [0, 1]];
            } else if (e.length === 2) {
              return [r, [0, 1], e[1]];
            } else {
              return [r, e[1], e[2]];
            }
          }
          return e;
        }), N, t, {
          spring: l.f
        }).forEach(({
          keyframes: e,
          transition: t
        }, i) => {
          r.push(...K(i, e, t));
        });
        k = r;
      } else {
        let {
          onComplete: r,
          ...i
        } = b || {};
        if (typeof r == "function") {
          j = r;
        }
        k = K(e, y, {
          ...M,
          ...i
        }, t);
      }
      let I = new i(k);
      if (j) {
        I.finished.then(j);
      }
      if (t) {
        t.animations.push(I);
        I.finished.then(() => {
          (0, n.i)(t.animations, I);
        });
      }
      return I;
    };
  }();
  e.s(["f", 0, F], 958361);
}, 447251, e => {
  "use strict";

  e.i(735579);
  var t = e.i(758307);
  var r = e.i(538463);
  var i = e.i(138914);
  e.s(["f", 0, function () {
    if (!t.E.current) {
      (0, r.f)();
    }
    let [e] = (0, i.useState)(t.d.current);
    return e;
  }]);
}, 512914, e => {
  "use strict";

  var t = e.i(907953);
  var r = e.i(158134);
  var i = e.i(997043);
  e.s(["f", 0, function (e, n) {
    let a = (0, i.f)(n());
    let l = () => a.set(n());
    l();
    (0, r.f)(() => {
      let r = () => t.y.preRender(l, false, true);
      let i = e.map(e => e.on("change", r));
      return () => {
        i.forEach(e => e());
        (0, t.Y)(l);
      };
    });
    return a;
  }]);
}, 997043, e => {
  "use strict";

  var t = e.i(964355);
  var r = e.i(138914);
  var i = e.i(77994);
  var n = e.i(460590);
  e.s(["f", 0, function (e) {
    let a = (0, n.f)(() => (0, t.o)(e));
    let {
      isStatic: l
    } = (0, r.useContext)(i.f);
    if (l) {
      let [, t] = (0, r.useState)(e);
      (0, r.useEffect)(() => a.on("change", t), []);
    }
    return a;
  }]);
}, 561125, e => {
  "use strict";

  var t = e.i(562667);
  var r = e.i(460590);
  var i = e.i(512914);
  var n = e.i(964355);
  function a(e, t) {
    let n = (0, r.f)(() => []);
    return (0, i.f)(e, () => {
      n.length = 0;
      let r = e.length;
      for (let t = 0; t < r; t++) {
        n[t] = e[t].get();
      }
      return t(n);
    });
  }
  e.s(["f", 0, function e(l, s, o, c) {
    if (typeof l == "function") {
      let e;
      n.I.current = [];
      l();
      e = (0, i.f)(n.I.current, l);
      n.I.current = undefined;
      return e;
    }
    if (o !== undefined && !Array.isArray(o) && typeof s != "function") {
      var u = l;
      var d = s;
      var m = o;
      var f = c;
      let t = (0, r.f)(() => Object.keys(m));
      let i = (0, r.f)(() => ({}));
      for (let r of t) {
        i[r] = e(u, d, m[r], f);
      }
      return i;
    }
    let p = typeof s == "function" ? s : function (...e) {
      let r = !Array.isArray(e[0]);
      let i = r ? 0 : -1;
      let n = e[0 + i];
      let a = e[1 + i];
      let l = e[2 + i];
      let s = e[3 + i];
      let o = (0, t.f)(a, l, s);
      if (r) {
        return o(n);
      } else {
        return o;
      }
    }(s, o, c);
    let h = Array.isArray(l) ? a(l, p) : a([l], ([e]) => p(e));
    let g = Array.isArray(l) ? undefined : l.accelerate;
    if (g && !g.isTransformed && typeof s != "function" && Array.isArray(o) && c?.clamp !== false) {
      h.accelerate = {
        ...g,
        times: s,
        keyframes: o,
        isTransformed: true,
        ...(c?.ease ? {
          ease: c.ease
        } : {})
      };
    }
    return h;
  }], 561125);
}, 163607, e => {
  "use strict";

  var t = e.i(138914);
  function r() {
    return (r = Object.assign.bind()).apply(null, arguments);
  }
  e.s(["f", 0, function (e) {
    return t.createElement("svg", r({
      xmlns: "http://www.w3.org/2000/svg",
      width: 16,
      height: 16,
      fill: "none",
      viewBox: "0 0 16 16"
    }, e), t.createElement("path", {
      fill: "currentColor",
      d: "M8 1.417a6.584 6.584 0 1 1-6.42 8.045.75.75 0 0 1 1.463-.332A5.084 5.084 0 1 0 8 2.916c-1.817 0-3.41.955-4.309 2.39H4.76a.75.75 0 0 1 0 1.5H2.167a.75.75 0 0 1-.75-.75V3.14a.75.75 0 1 1 1.5 0v.678A6.57 6.57 0 0 1 8 1.417",
      style: {
        fillOpacity: 1
      }
    }));
  }]);
}, 345441, 352535, e => {
  "use strict";

  var t = e.i(138914);
  function r() {
    return (r = Object.assign.bind()).apply(null, arguments);
  }
  function i() {
    return (i = Object.assign.bind()).apply(null, arguments);
  }
  e.s(["f", 0, function (e) {
    return t.createElement("svg", r({
      xmlns: "http://www.w3.org/2000/svg",
      width: 20,
      height: 20,
      fill: "none",
      viewBox: "0 0 20 20"
    }, e), t.createElement("path", {
      fill: "currentColor",
      d: "M7.35 4.959c.796 0 1.442.645 1.442 1.44V13.6c0 .796-.646 1.441-1.442 1.441H5.983a1.44 1.44 0 0 1-1.441-1.44V6.4c0-.796.645-1.441 1.441-1.442zm6.667 0c.796 0 1.442.645 1.442 1.44V13.6c0 .796-.646 1.441-1.442 1.441H12.65a1.44 1.44 0 0 1-1.441-1.44V6.4c0-.796.645-1.441 1.441-1.442z",
      style: {
        fillOpacity: 1
      }
    }));
  }], 345441);
  e.s(["f", 0, function (e) {
    return t.createElement("svg", i({
      xmlns: "http://www.w3.org/2000/svg",
      width: 20,
      height: 20,
      fill: "none",
      viewBox: "0 0 20 20"
    }, e), t.createElement("path", {
      fill: "currentColor",
      d: "M5.325 2.718a2.27 2.27 0 0 1 2.168.09h.001l8.794 5.353.133.087c1.328.936 1.285 3-.13 3.864l-.014.007-8.783 5.139h.001c-.702.43-1.53.401-2.17.092-.607-.294-1.131-.89-1.194-1.694l-.006-.163V4.573c0-.887.553-1.542 1.2-1.855m.55 12.775c0 .093.05.203.212.282.17.082.362.072.496-.01l.014-.008 8.788-5.145c.335-.21.334-.748-.006-.955h-.001L6.584 4.302l-.001-.001a.53.53 0 0 0-.496-.009c-.163.079-.212.188-.212.28z",
      style: {
        fillOpacity: 1
      }
    }));
  }], 352535);
}, 131546, e => {
  "use strict";

  var t = e.i(138914);
  function r() {
    return (r = Object.assign.bind()).apply(null, arguments);
  }
  e.s(["f", 0, function (e) {
    return t.createElement("svg", r({
      xmlns: "http://www.w3.org/2000/svg",
      width: 20,
      height: 20,
      fill: "none",
      viewBox: "0 0 20 20"
    }, e), t.createElement("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M15.1 1.575a3.275 3.275 0 0 1 3.275 3.276v6.033a3.275 3.275 0 0 1-3.274 3.274h-.893v.893a3.275 3.275 0 0 1-3.274 3.274H4.9a3.275 3.275 0 0 1-3.275-3.274V9.018A3.276 3.276 0 0 1 4.9 5.742h.892v-.891a3.276 3.276 0 0 1 3.275-3.276zM4.9 7.492c-.842 0-1.525.683-1.525 1.526v6.033c0 .842.683 1.524 1.525 1.524h6.034c.841 0 1.524-.682 1.524-1.524V9.018c0-.843-.682-1.526-1.524-1.526zm4.167-4.167c-.842 0-1.525.683-1.525 1.526v.891h3.392a3.275 3.275 0 0 1 3.274 3.276v3.39h.893c.841 0 1.524-.682 1.524-1.524V4.85c0-.842-.682-1.525-1.524-1.526z",
      clipRule: "evenodd",
      style: {
        fillOpacity: 1
      }
    }));
  }]);
}]);