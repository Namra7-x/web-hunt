(globalThis.TURBOPACK ||= []).push([typeof document == "object" ? document.currentScript : undefined, 613912, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(138914);
  var a = e.i(536925);
  var n = e.i(753074);
  function _Component3({
    tag: e
  }) {
    return <n.f color={e.color ?? "blue"} className="mt-6 -mb-1 py-1.5">{e.name}</n.f>;
  }
  var s = e.i(610963);
  var o = e.i(600822);
  var c = e.i(142423);
  var d = e.i(268714);
  var u = e.i(438272);
  var m = e.i(669848);
  var p = e.i(347706);
  var f = e.i(385814);
  let h = {
    "ease-in-out-quick": {
      duration: 300,
      easing: "cubic-bezier(0.4, 0, 0.2, 1)"
    },
    "ease-in-out-slow": {
      duration: 500,
      easing: "cubic-bezier(0.5, 0, 0.5, 1)"
    },
    "ease-out-cubic": {
      duration: 300,
      easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)"
    }
  };
  let _Component5 = ({
    isOpen: e,
    closeInstantly: a = false,
    richTextContent: n,
    containerId: l,
    ariaLabelledById: s,
    mediaItemSlot: o,
    cta: c,
    component: d,
    transition: u = "ease-in-out-quick"
  }) => {
    let m = i.useRef(null);
    return <div id={l} aria-labelledby={s} aria-hidden={!e} inert={!e} className={(0, r.q)("grid overflow-hidden transition-[grid-template-rows,padding-bottom,opacity] motion-reduce:transition-none", {
      "grid-rows-[minmax(0,0fr)] pb-0 opacity-0": !e,
      "grid-rows-[minmax(0,1fr)] pb-6 opacity-100": e
    })} style={{
      transitionDuration: a && !e ? "0ms" : `${h[u].duration}ms`,
      transitionTimingFunction: h[u].easing,
      willChange: "grid-template-rows, padding-bottom, opacity"
    }}><div ref={m} className="min-h-0 min-w-0 space-y-4"><div className="prose prose-sm text-primary-60">{n}</div>{o}{d && <div>{d}</div>}{e && c}</div></div>;
  };
  let _Component = ({
    isScheduled: e,
    durationMs: i,
    className: a
  }) => <div aria-hidden="true" className={(0, r.q)("size-full origin-start animate-[accordion-progress_linear_both]", a)} style={{
    animationDuration: `${i}ms`,
    animationPlayState: e ? "running" : "paused"
  }} />;
  let _Component6 = ({
    isOpen: e,
    showHoverIndicator: i,
    transitionScheduled: a,
    progressIndicatorDuration: n,
    children: l,
    className: s
  }) => <div className={(0, r.q)("group flex flex-col", s)}>{l}<div className="relative h-px w-full"><div className={(0, r.q)("absolute inset-0 bg-primary-100 transition-opacity", {
        "opacity-12": i,
        "opacity-4": !i
      })} />{n && e && <_Component isScheduled={a} durationMs={n} className="bg-primarySolid-44" />}</div></div>;
  var y = e.i(839559);
  var x = e.i(316260);
  let _Component4 = ({
    heading: e,
    isOpen: i,
    onClick: a,
    ariaControlsId: n,
    buttonId: l,
    showIcon: s = true,
    headingStyle: o = "p1",
    disabled: c = false,
    className: d
  }) => {
    let _Component2 = i ? y.f : x.f;
    return <button id={l} type="button" className={(0, r.q)("flex scroll-mt-[calc(var(--header-h)+(--spacing(6)))] items-center gap-4 text-primary-100", d)} onClick={a} aria-expanded={i} aria-controls={n} disabled={c}><h3 className={(0, r.q)("grow py-4 text-start text-pretty", {
        "text-p1": o === "p1",
        "text-p2": o === "p2",
        "text-h4": o === "h4"
      })}>{e}</h3>{s && <_Component2 className="shrink-0" aria-hidden="true" />}</button>;
  };
  let A = ({
    children: e,
    hasMedia: i,
    ...a
  }) => <div {...a} className={p.d}><div className="relative [--column-gap:--spacing(6)] [--column-width:calc((100%-var(--column-gap))/2)] lg:[--column-gap:--spacing(12)]"><div className={(0, r.q)({
        "md:w-(--column-width)": i
      })}>{e}</div></div></div>;
  var E = e.i(371620);
  let L = ({
    id: e,
    number: i,
    heading: a,
    content: n,
    tag: s,
    cta: o,
    component: c,
    isSelected: d,
    closeInstantly: u,
    mediaItem: m,
    mediaInteractionProps: p,
    videoAutoPlay: f,
    transitionScheduled: h,
    progressIndicatorDuration: g,
    onSelect: b
  }) => {
    let y = (0, r.q)("w-full flex-col items-start gap-3 text-start text-h5 after:absolute after:inset-0 after:z-1 after:rounded-sm after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-brand-blue-400", {
      "text-primary-100": d,
      "text-primary-60 group-hover/step:text-primary-44": !d
    });
    let x = <t.Fragment><span className={(0, r.q)("flex size-6 items-center justify-center rounded-full text-meta text-background", {
        "bg-primary-100": d,
        "bg-primary-60 group-hover/step:bg-primary-44": !d
      })}>{i}</span>{a}</t.Fragment>;
    return <div><div className="py-6">{s && <_Component3 tag={s} />}<div className="group/step relative"><h3 id={`trigger_${e}`} className="scroll-mt-[calc(var(--header-h)+(--spacing(6)))]"><button id={`mobile_trigger_${e}`} type="button" aria-expanded={d} aria-disabled={d || undefined} aria-controls={`content_${e}`} aria-describedby={`description_${e}`} onClick={b} className={(0, r.q)(y, "flex md:hidden")}>{x}</button><button type="button" aria-pressed={d} aria-controls={m ? `media_${e}` : undefined} aria-describedby={`description_${e}`} onClick={b} className={(0, r.q)(y, "hidden md:flex")}>{x}</button></h3><div id={`description_${e}`} className={(0, r.q)("prose prose-sm mt-2 text-p2 text-primary-60 [&_a]:relative [&_a]:z-10 [&_button]:relative [&_button]:z-10", {
            "group-hover/step:text-primary-44": !d
          })}>{n}</div></div><div id={`content_${e}`} aria-labelledby={`mobile_trigger_${e}`} className={(0, r.q)("grid duration-300 ease-in-out motion-reduce:transition-none md:visible md:block md:opacity-100 md:transition-none", {
          "visible grid-rows-[minmax(0,1fr)] opacity-100": d,
          "invisible grid-rows-[minmax(0,0fr)] opacity-0": !d,
          "transition-[grid-template-rows,opacity,visibility]": d || !u,
          "transition-none": !d && u
        })}><div className="min-h-0 overflow-hidden md:overflow-visible">{m && <div {...p} id={`media_${e}`} aria-hidden={!d} inert={!d} className={(0, r.q)("relative mt-4 aspect-square overflow-hidden rounded-[8px] motion-reduce:transition-none md:absolute md:inset-y-0 md:inset-e-0 md:mt-0 md:aspect-auto md:w-(--column-width) md:duration-300 md:motion-safe:transition-opacity", {
              "md:z-10 md:opacity-100": d,
              "pointer-events-none md:opacity-0": !d
            })}><E.default {...m} borderRadius="rounded-none" caption={undefined} className="h-full" imageClassName="object-cover" fill={true} ignoreAspectRatio={true} height="100%" videoAutoPlay={f} isVisible={d} /></div>}{c && <div className="mt-4">{c}</div>}{o && <div className="mt-4">{o}</div>}</div></div></div><div className={(0, r.q)("h-px", {
        "bg-primary-100": d && !g,
        "bg-primary-12": !d || !!g
      })}>{g && d && <_Component isScheduled={h} durationMs={g} className="bg-primary-100" />}</div></div>;
  };
  var N = e.i(428232);
  var j = e.i(278328);
  let S = {
    saturn: {
      horizontalBalance: "equal",
      mediaInclusion: "external",
      mediaPosition: "right",
      allowFullyClosed: false,
      showIcon: false,
      mediaRatio: "1/1",
      itemsVerticalTreatment: "top-wide",
      autoAdvanceTime: 5000
    },
    jupiter: {
      horizontalBalance: "more-media",
      mediaInclusion: "external",
      mediaPosition: "right",
      allowFullyClosed: false,
      showIcon: false,
      mediaRatio: "16/9",
      itemsVerticalTreatment: "top-wide",
      openHeadingStyle: "h4",
      closedHeadingStyle: "p2",
      hoverFocus: true,
      transition: "ease-out-cubic",
      autoAdvanceTime: 5000
    },
    default: {
      horizontalBalance: "equal",
      mediaInclusion: "mobile-inline",
      mediaPosition: "left",
      allowFullyClosed: true,
      showIcon: true,
      mediaRatio: "1/1",
      itemsVerticalTreatment: "center"
    }
  };
  let C = ({
    accordionItems: e,
    variant: n,
    disableAutoAdvance: h,
    contentfulDebugAttributes: v
  }) => {
    let {
      ref: y,
      isIntersecting: x
    } = (0, a.A)({
      threshold: 0.5
    });
    let {
      effectiveLocale: E
    } = (0, u.f)();
    let C = S[n];
    let [k, M] = (0, i.useState)(C.allowFullyClosed ? undefined : e[0]?.id);
    let I = e.find(e => e.mediaItem !== undefined)?.mediaItem;
    let _ = e.find(e => e.id === k)?.mediaItem ?? I;
    let O = h ? undefined : C.autoAdvanceTime;
    let T = e => !!O || e.__typename === "mediaItem" && !!e.videoAutoPlay;
    let R = (0, i.useRef)(0);
    let D = (0, i.useRef)(null);
    let [P, B] = (0, i.useState)();
    let [q, K] = (0, i.useState)({});
    let z = (0, i.useCallback)(e => {
      if (e) {
        D.current?.reset(null);
      }
      B(e ? "loading" : undefined);
    }, []);
    let F = t => {
      if (O && !(e.length < 2)) {
        return {
          videoLoop: false,
          onDurationChange: e => K(r => r[t] === e ? r : {
            ...r,
            [t]: e
          }),
          ...(t === k && {
            onVideoMountChange: z,
            onPlaybackStart: () => B("playing"),
            onPlaybackEnd: () => D.current?.reset(0)
          })
        };
      }
    };
    let H = k ? q[k] : undefined;
    let $ = P ? null : O;
    let U = P ? H && H * 1000 : O;
    let G = (0, i.useRef)(false);
    let V = (0, i.useRef)(false);
    let W = (0, i.useRef)(null);
    let Y = (0, i.useCallback)(e => {
      W.current = e;
      y(e);
    }, [y]);
    let [J, Q] = (0, i.useState)(false);
    let X = (0, i.useCallback)((e = W.current?.contains(document.activeElement)) => {
      if (!x || V.current || e || G.current) {
        D.current?.pause();
      } else {
        D.current?.resume();
      }
    }, [x]);
    (0, i.useEffect)(() => {
      if (!O || e.length <= 1) {
        return;
      }
      D.current?.dispose();
      let t = N.f({
        delayMs: O ?? 0,
        advance: () => {
          let t = (R.current + 1) % e.length;
          M(e[t].id);
        },
        onStateChange: e => {
          Q(e === "scheduled");
        }
      });
      D.current = t;
      return () => {
        t.dispose();
        D.current = null;
      };
    }, [O, e]);
    (0, i.useEffect)(() => {
      R.current = Math.max(0, e.findIndex(e => e.id === k));
      D.current?.reset($);
    }, [k, e, $, O]);
    (0, i.useEffect)(() => {
      X();
    }, [O, e, X]);
    let Z = (0, i.useCallback)(() => {
      G.current = true;
      D.current?.pause();
    }, []);
    let ee = (0, i.useCallback)((e, t) => () => {
      G.current = false;
      R.current = t;
      X();
      m.f.logAccordionItemToggled({
        identifier: e,
        metadata: {
          open: "true",
          index: t.toString()
        }
      });
      M(t => {
        if (e !== t || !C.allowFullyClosed) {
          return e;
        }
      });
    }, [C, X]);
    let et = (({
      accordionItems: e,
      setOpenItemId: t
    }) => {
      let r = (0, j.k)();
      let a = (0, i.useRef)(false);
      let [n, l] = (0, i.useState)(0);
      (0, i.useEffect)(() => {
        if (!a.current && !window.location.hash) {
          a.current = true;
          t(e[0]?.id);
        }
      }, [e, t]);
      (0, i.useEffect)(() => {
        if (!r) {
          return;
        }
        let i = function (e, t) {
          if (!t) {
            return;
          }
          let r = function (e) {
            try {
              return decodeURIComponent(e);
            } catch {
              return e;
            }
          }(t);
          return e.find(e => e.deeplinkId === r || e.id === r)?.id;
        }(e, r.substring(1));
        if (i) {
          let e;
          a.current = true;
          l(e => e + 1);
          t(i);
          e = requestAnimationFrame(() => {
            document.getElementById(`trigger_${i}`)?.scrollIntoView({
              behavior: "smooth",
              block: "start"
            });
          });
          return () => {
            cancelAnimationFrame(e);
          };
        }
      }, [e, r, t]);
      (0, i.useEffect)(() => {
        if (!n) {
          return;
        }
        let e = requestAnimationFrame(() => {
          l(0);
        });
        return () => {
          cancelAnimationFrame(e);
        };
      }, [n]);
      return n > 0;
    })({
      accordionItems: e,
      setOpenItemId: M
    });
    let er = {
      onPointerEnter: e => {
        if (e.pointerType !== "touch") {
          V.current = true;
          X();
        }
      },
      onPointerLeave: () => {
        V.current = false;
        X();
      },
      onFocusCapture: () => D.current?.pause(),
      onBlurCapture: e => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          X(false);
        }
      },
      onPointerDownCapture: Z
    };
    let ei = {
      onClickCapture: Z,
      onKeyDownCapture: e => {
        if (["Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
          Z();
        }
      }
    };
    let ea = <div>{e.map((e, i) => {
        let a = k === e.id;
        let u = `trigger_${e.id}`;
        let m = `content_${e.id}`;
        let p = null;
        if (e.mediaItem && C.mediaInclusion === "mobile-inline") {
          p = <d.default {...e.mediaItem} ratio={C.mediaRatio} borderRadius="rounded-md" className="@md:hidden multi-columns:block" caption={undefined} videoAutoPlay={T(e.mediaItem)} isVisible={a} />;
        }
        let h = e.cta && ((0, c.Q)(e.cta) ? <o.default {...e.cta} className="inline-flex" /> : <s.default {...(0, f.z)({
          link: e.cta,
          effectiveLocale: E
        })} className="inline-flex" icon={e.cta.iconWeb2} />);
        if (n === "saturn") {
          let r = e.mediaItem ?? I;
          return <L id={e.id} number={i + 1} heading={e.heading} content={e.content} tag={e.tag} cta={h} component={e.component} isSelected={a} closeInstantly={et} mediaItem={r && {
            ...r,
            ...F(e.id)
          }} mediaInteractionProps={ei} videoAutoPlay={r && T(r)} transitionScheduled={a && P !== "loading" && J} progressIndicatorDuration={U} onSelect={ee(e.id, i)} key={e.id} />;
        }
        return <_Component6 isOpen={a} showHoverIndicator={C.allowFullyClosed || !a} transitionScheduled={a && P !== "loading" && J} progressIndicatorDuration={U} className={(0, r.q)({
          "transition-opacity duration-short ease-curve-a group-focus-within/accordion:opacity-40 group-hover/accordion:opacity-40 focus-within:opacity-100! hover:opacity-100!": C.hoverFocus
        })} key={e.id}>{e.tag && <_Component3 tag={e.tag} />}<_Component4 buttonId={u} ariaControlsId={m} heading={e.heading} isOpen={a} onClick={ee(e.id, i)} showIcon={C.showIcon} headingStyle={a ? C.openHeadingStyle : C.closedHeadingStyle} disabled={!C.allowFullyClosed && a} /><_Component5 isOpen={a} closeInstantly={et} richTextContent={e.content} containerId={m} ariaLabelledById={u} mediaItemSlot={p} cta={h} component={e.component} transition={C.transition} /></_Component6>;
      })}</div>;
    if (n === "saturn") {
      return <A {...v} {...er} ref={Y} hasMedia={!!I}>{ea}</A>;
    } else if (_) {
      return <div {...v} {...er} className={(0, r.q)(p.d, p.D, "multi-columns:flex multi-columns:px-0 @md:shaded-container:px-0!", {
        "gap-y-6": C.itemsVerticalTreatment === "top-wide"
      })} ref={Y}><div {...ei} className={(0, r.q)("col-span-full col-start-1 @md:row-start-1", {
          "hidden @md:flex": C.mediaInclusion === "mobile-inline",
          "@md:col-span-6 toc-visible:@md:col-span-4": C.horizontalBalance === "equal",
          "@md:col-span-9 toc-visible:@md:col-span-5": C.horizontalBalance === "more-media",
          "@md:col-start-4": C.mediaPosition === "right" && C.horizontalBalance === "more-media",
          "@md:col-start-7 toc-visible:@md:col-start-5": C.mediaPosition === "right" && C.horizontalBalance === "equal",
          "toc-visible:@md:col-start-4": C.mediaPosition === "right" && C.horizontalBalance === "more-media"
        })}><div className="relative w-full" style={{
            aspectRatio: C.mediaRatio
          }}>{e.map(e => {
              let i = e.id === k;
              let a = e.mediaItem ?? I;
              if (a) {
                return <div className={(0, r.q)("absolute inset-0 transition-opacity duration-300", {
                  "z-10 opacity-100": i,
                  "pointer-events-none z-0 opacity-0": !i
                })} key={e.id}><d.default {...a} ratio={C.mediaRatio} borderRadius="rounded-md" height="auto" {...F(e.id)} videoAutoPlay={T(a)} isVisible={i} /></div>;
              } else {
                return null;
              }
            })}</div></div><div className={(0, r.q)("col-span-full col-start-1 @md:row-start-1", {
          "@md:col-span-6 toc-visible:@md:col-span-4": C.horizontalBalance === "equal",
          "@md:col-span-3": C.horizontalBalance === "more-media",
          "@md:col-start-7 toc-visible:@md:col-start-5": C.mediaPosition === "left" && C.horizontalBalance === "equal",
          "@md:col-start-10 toc-visible:@md:col-start-6": C.mediaPosition === "left" && C.horizontalBalance === "more-media",
          "@md:grid @md:grid-cols-6 @md:items-center": C.itemsVerticalTreatment === "center"
        })}><div className={(0, r.q)("group/accordion flex w-full flex-col", {
            "@md:col-start-2 @md:col-end-6": C.itemsVerticalTreatment === "center",
            "border-y border-primary-12 @md:border-none": C.mediaInclusion === "mobile-inline"
          })}>{ea}</div></div></div>;
    } else {
      return <div {...v} {...er} ref={Y} className={(0, r.q)(p.d, p.D, "px-5 @md:px-6 multi-columns:flex multi-columns:px-0")}><div className="group/accordion col-span-full flex flex-col border-t border-primary-4 @md:col-start-4 @md:col-end-10 toc-visible:@md:col-start-2 toc-visible:@md:col-end-8">{ea}</div></div>;
    }
  };
  e.s(["default", 0, e => <i.Suspense fallback={null}><C {...e} /></i.Suspense>], 613912);
}, 529063, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(22074);
  var i = e.i(7284);
  var a = e.i(610963);
  var n = e.i(517172);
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
  function d(e) {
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
  function u(e) {
    let t = new TextEncoder();
    let r = [];
    let i = "";
    for (let a of e) {
      if (i && t.encode(i + a).length > 75) {
        r.push(i);
        i = ` ${a}`;
      } else {
        i += a;
      }
    }
    r.push(i);
    return r.join("\r\n");
  }
  function m(e) {
    var t;
    let r = new Date(e.startDateTime);
    let i = new Date(e.endDateTime);
    return (t = e.eventSlug).length <= 255 && s.test(t) && !!e.title.trim() && !d(e.title) && !d(e.description) && !d(e.location) && !Number.isNaN(r.getTime()) && !Number.isNaN(i.getTime()) && i > r;
  }
  function p(e) {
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
  function f(e) {
    return new Date(e).toISOString().replaceAll("-", "").replaceAll(":", "").replace(/\.\d{3}Z$/, "Z");
  }
  let h = ["google", "outlook", "ics"];
  let g = {
    google: function (e, t) {
      let r;
      let i = p(t);
      if (i === null) {
        return null;
      } else {
        return {
          href: i ?? ((r = new URL("https://calendar.google.com/calendar/render")).searchParams.set("action", "TEMPLATE"), r.searchParams.set("text", e.title), r.searchParams.set("dates", `${f(e.startDateTime)}/${f(e.endDateTime)}`), e.description && r.searchParams.set("details", e.description), e.location && r.searchParams.set("location", e.location), r.toString()),
          external: true,
          rel: "noreferrer nofollow"
        };
      }
    },
    outlook: function (e, t) {
      let r;
      let i = p(t);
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
      let r = p(t);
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
              let a = o(e.endDateTime);
              if (!m(e) || !r || !i || !a) {
                throw Error("Invalid calendar event data");
              }
              let n = `openai.com:event-calendar:${e.eventSlug}`;
              let l = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//OpenAI//Event Calendar//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT", `UID:${n}`, `DTSTAMP:${r}`, `DTSTART:${i}`, `DTEND:${a}`, `SUMMARY:${c(e.title)}`, ...(e.description ? [`DESCRIPTION:${c(e.description)}`] : []), ...(e.location ? [`LOCATION:${c(e.location)}`] : []), "END:VEVENT", "END:VCALENDAR"];
              return `${l.map(u).join("\r\n")}\r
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
    endDateTime: d,
    googleCalendarUrl: u,
    outlookCalendarUrl: p,
    icsDownloadUrl: f,
    contentfulDebugAttributes: b
  }) {
    let y = (0, n.f)();
    if (!e || !r || !c || !d) {
      return null;
    }
    let x = function ({
      eventData: e,
      authoredUrls: t,
      labels: r
    }) {
      if (m(e)) {
        return h.map(i => {
          let a = g[i](e, t[i]);
          if (a) {
            return {
              type: i,
              label: r[i],
              analyticsAction: `${e.eventSlug}-${i}`,
              buttonProps: a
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
        endDateTime: d
      },
      authoredUrls: {
        google: u,
        outlook: p,
        ics: f
      },
      labels: {
        google: y.formatMessage(v.googleCalendar),
        outlook: y.formatMessage(v.outlook),
        ics: y.formatMessage(v.downloadCalendarFile)
      }
    });
    if (x.length === 0) {
      return null;
    } else {
      return <div {...b} className={(0, i.q)(l.d, l.D)}><ul className="col-span-full flex max-w-none flex-wrap items-center justify-start gap-5">{x.map(e => <li key={e.type}><a.default variant="primary-button" analyticsAction={e.analyticsAction} {...e.buttonProps}>{e.label}</a.default></li>)}</ul></div>;
    }
  }], 529063);
}, 507322, e => {
  e.v({
    control: "lvJ3yW_control",
    labeledControl: "lvJ3yW_labeledControl",
    labeledControlIcon: "lvJ3yW_labeledControlIcon"
  });
}, 35527, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(345441);
  var i = e.i(352535);
  var a = e.i(22074);
  var n = e.i(7284);
  var l = e.i(25027);
  var s = e.i(517172);
  var o = e.i(507322);
  let c = (0, a.W)({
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
    className: a,
    isPlaying: d,
    onTogglePlayback: u,
    variant: m = "icon"
  }) {
    let p = (0, s.f)();
    let f = p.formatMessage(d ? c.pause : c.play);
    if (m === "labeled") {
      let l = p.formatMessage(d ? c.pauseLabel : c.playLabel);
      return <button aria-controls={e} aria-label={f} className={(0, n.q)(o.default.labeledControl, a)} onClick={u} title={f} type="button"><span className={o.default.labeledControlIcon} aria-hidden="true">{d ? <r.f width={14} height={14} /> : <i.f width={14} height={14} />}</span><span>{l}</span></button>;
    }
    return <l.default ariaControls={e} ariaLabel={f} className={(0, n.q)(o.default.control, a)} icon={d ? "pause-sm-fill" : "play-sm-fill"} onClick={u} size={32} title={f} transition="opacity" variant="primary-inverse-icon-button" />;
  }]);
}, 574236, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(138914);
  var i = e.i(536925);
  var a = e.i(453214);
  let _Component8 = ({
    className: e,
    id: a,
    onResizeCaption: n,
    children: l
  }) => {
    let s = r.default.useRef(null);
    (0, i.S)({
      ref: s,
      box: "border-box",
      onResize: ({
        height: e
      }) => e && n?.(e)
    });
    return <div ref={s} className={e} id={a}>{l}</div>;
  };
  let _Component7 = ({
    className: e,
    id: n,
    external: l,
    href: s,
    ariaLabel: o,
    analyticsAction: c,
    onResizeCaption: d,
    children: u
  }) => {
    let m = r.default.useRef(null);
    (0, i.S)({
      ref: m,
      box: "border-box",
      onResize: ({
        height: e
      }) => e && d?.(e)
    });
    return <a.default ref={m} href={s} external={l} className={e} ariaLabel={o} analyticsAction={c} id={n}>{u}</a.default>;
  };
  e.s(["ResizableCaptionLink", 0, e => e.href ? <_Component7 {...e} href={e.href} /> : <_Component8 {...e} />]);
}, 958768, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(138914);
  var a = e.i(839559);
  var n = e.i(316260);
  let _Component9 = ({
    isOpen: e
  }) => {
    let i = "ease-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity motion-reduce:transition-none";
    return <span aria-hidden={true} className="relative size-3.5 shrink-0"><n.f height={undefined} width={12} className={(0, r.q)(i, "size-3", {
        "duration-fast": e,
        "duration-medium": !e,
        "opacity-100": !e,
        "opacity-0": e
      })} /><a.f height={undefined} width={16} className={(0, r.q)(i, "size-4", {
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
    children: a,
    contentfulDebugAttributes: n
  }) => {
    let c = (0, i.useId)();
    let d = (0, i.useId)();
    let u = (0, i.useContext)(o.f);
    let [m, p] = (0, i.useState)("closed");
    let f = m !== "closed";
    let h = (0, i.useCallback)(() => {
      u?.();
      p("anchor");
    }, [u]);
    return <section {...n}><div className={(0, r.q)(s.d, s.D)}><button id={d} type="button" className={(0, r.q)("col-span-full flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-2 p-5 text-cta select-none", s.A)} aria-expanded={f} aria-controls={c} onClick={() => p(e => e === "closed" ? "open" : "closed")}><span>{e}</span><_Component9 isOpen={f} /></button></div><div id={c} role="region" aria-labelledby={d} aria-hidden={!f} inert={!f} className={(0, r.q)("grid overflow-clip", m !== "anchor" && "transition-[grid-template-rows] duration-medium motion-reduce:transition-none", {
        "grid-rows-[0fr] contain-paint": !f,
        "grid-rows-[1fr]": f
      })}><div className="min-h-0 overflow-clip"><div className="flex flex-col gap-20 pt-20 @md:gap-30 @md:pt-30"><o.f.Provider value={h}>{a}</o.f.Provider></div></div></div></section>;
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
  var a = e.i(733873);
  var n = e.i(138914);
  var l = e.i(25027);
  var s = e.i(148527);
  var o = e.i(517172);
  var c = e.i(855541);
  var d = e.i(958361);
  var u = e.i(997043);
  var m = e.i(447251);
  var p = e.i(561125);
  let f = {
    type: "spring",
    stiffness: 600,
    damping: 40
  };
  let h = "data-[state=closed]:duration-350 md:data-[state=closed]:duration-300";
  let _Component0 = e => <a.f.div {...e} aria-hidden="true" className="absolute inset-x-0 top-4 z-20 h-1.5 cursor-grab touch-none before:absolute before:inset-x-0 before:-inset-y-4 before:content-[''] active:cursor-grabbing md:hidden"><div className="mx-auto h-full w-24 rounded-full bg-primary-12" /></a.f.div>;
  e.s(["default", 0, ({
    id: e,
    trigger: v,
    isComponentTrigger: b,
    title: y,
    width: x,
    children: w,
    contentfulDebugAttributes: A
  }) => {
    let E;
    let L;
    let N;
    let j;
    let S;
    let C;
    let k;
    let M = (0, o.f)();
    let [I, _] = (0, n.useState)(false);
    let [O, T] = (0, n.useState)(false);
    let R = (0, n.useRef)(null);
    let D = (0, n.useRef)(null);
    let P = (0, n.useId)();
    let B = (0, n.useId)();
    let q = (0, n.useRef)("keyboard");
    E = (0, n.useRef)(null);
    L = (0, n.useRef)(0);
    N = (0, u.f)(0);
    j = (0, m.f)();
    S = (0, p.f)(N, e => Math.max(0, 1 - e / (E.current?.offsetHeight ?? window.innerHeight)));
    C = () => {
      requestAnimationFrame(() => requestAnimationFrame(() => _(false)));
    };
    k = () => N.set(0);
    let {
      dragOffset: K,
      overlayOpacity: z,
      sheetRef: F,
      resetDragOffset: H,
      handlePanStart: $,
      handlePan: U,
      handlePanEnd: G
    } = {
      dragOffset: N,
      overlayOpacity: S,
      sheetRef: E,
      resetDragOffset: k,
      handlePanStart: () => {
        N.stop();
        L.current = N.get();
      },
      handlePan: (e, {
        offset: t
      }) => {
        N.set(Math.max(0, L.current + t.y));
      },
      handlePanEnd: (e, {
        offset: t,
        velocity: r
      }) => {
        let i;
        let a = Math.max(0, L.current + t.y);
        i = r.y;
        let n = a > 120 || a > 24 && i > 600;
        N.set(a);
        if (j) {
          if (n) {
            _(false);
          } else {
            k();
          }
        } else {
          requestAnimationFrame(() => {
            if (n) {
              var e;
              var t;
              let i;
              let n;
              let l = (E.current?.getBoundingClientRect().height ?? window.innerHeight) + 1;
              (0, d.f)(N, l, {
                ...(i = Math.min(0.32, Math.max(0.18, (e = Math.max(1, l - a)) / Math.max(t = r.y, 1800))), n = Math.min(1.5, Math.max(0, t) * i / e), {
                  type: "tween",
                  duration: i,
                  ease: e => e * (n + (1 - n) * e)
                }),
                onComplete: C
              });
              return;
            }
            (0, d.f)(N, 0, {
              ...f,
              velocity: r.y
            });
          });
        }
      }
    };
    (0, n.useEffect)(() => {
      let e;
      if (!I) {
        return;
      }
      let t = requestAnimationFrame(() => {
        e = requestAnimationFrame(() => {
          T(true);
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
        T(false);
        q.current = "keyboard";
        H();
      }
      _(e);
    };
    let W = (0, n.useEffectEvent)(e => {
      R.current = e;
      V(true);
    });
    (0, n.useEffect)(() => {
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
    return <r.F open={I} onOpenChange={V}>{b ? <div {...A} className="relative isolate self-start"><div aria-hidden="true" className="pointer-events-none relative z-0" id={P} inert={true}>{v}</div><span aria-hidden="true" className="sr-only" id={B}>{y}</span><r.d asChild={true} {...Y}><button aria-labelledby={`${P} ${B}`} className="absolute inset-0 z-1 cursor-pointer rounded-md focus:outline-none focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-primary-44" type="button" /></r.d></div> : <r.d {...Y} asChild={true} className="w-fit max-w-full place-self-start text-start">{v}</r.d>}<r.z><r.k asChild={true}><div style={{
            animation: J ? "none" : undefined
          }} className={(0, i.q)(s.P, h, "fixed inset-0 transition-opacity duration-300 ease-primary data-[state=closed]:animate-side-panel-overlay-hide data-[state=closed]:fill-mode-forwards motion-reduce:animate-none motion-reduce:transition-none", O ? "opacity-100" : "opacity-0")}><a.f.div aria-hidden="true" className="absolute inset-0 bg-scrim-dark-75" style={{
              opacity: z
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
            _(false);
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
          }} className={(0, i.q)(s.g, h, "fixed top-1/5 bottom-0 h-auto w-full transition-transform duration-300 ease-primary outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-bottom-full motion-reduce:animate-none motion-reduce:transition-none md:inset-y-0 md:h-screen md:data-[state=closed]:animate-side-panel-hide [&~[data-dotcom-chart-tooltip-scope]]:z-56!", O ? "translate-0" : "translate-y-full md:translate-inline-full md:translate-y-0", x === "wide" ? "md:max-w-md" : "md:max-w-[556px]")}><a.f.div ref={F} style={{
              y: K
            }} className="relative size-full rounded-t-md border-t border-primary-12 bg-background text-primary-100 shadow-lg md:rounded-none md:border-s md:border-t-0"><_Component0 onPanStart={$} onPan={U} onPanEnd={G} /><r.K asChild={true}><l.default ariaLabel={M.formatMessage({
                  id: "RIoZrd",
                  defaultMessage: [{
                    type: 0,
                    value: "Close drawer"
                  }]
                })} className="absolute inset-e-5 top-5 z-30" icon="xmark-lg" size={32} variantClassName="bg-primary-solid-4 text-primary-100 hover:bg-primary-solid-12 focus:outline-primary-12" /></r.K><div className="style-scrollbars-mobile-hidden h-full overflow-y-auto overscroll-y-contain rounded-[inherit]"><div className="flex min-w-0 flex-col gap-5 px-5 pt-10 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:pt-5"><r.Z className="flex min-h-8 items-center pe-11 text-p2 text-primary-60">{y}</r.Z>{w}</div></div></a.f.div></div></r.c></r.z></r.F>;
  }], 503691);
}, 607191, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(138142);
  var i = e.i(7284);
  var a = e.i(138914);
  var n = e.i(453214);
  var l = e.i(717367);
  var s = e.i(517172);
  e.s(["f", 0, ({
    headlineTag: e = "h3",
    titleSize: o = "small",
    position: c,
    description: d,
    buttonText: u,
    url: m
  }) => {
    let p = (0, a.createElement)(e, null, c);
    let f = (0, s.f)().formatMessage({
      id: "H7CaJJ",
      defaultMessage: [{
        type: 0,
        value: "Learn more"
      }]
    });
    return <n.default href={m} className="g-min-w-0 max-w-container flex grid-cols-3 flex-col gap-5 border-b border-primary-12 px-0 py-5 text-p2 transition duration-fast ease-linear hover:border-primary-44 @md:flex @md:flex-row @md:items-center"><div className="gap-6xs col-span-2 flex min-w-0 flex-1 shrink flex-col @md:col-span-5 @md:gap-3"><div className="flex min-w-fit flex-col pt-1"><span className={(0, i.q)("me-2 mb-1 shrink-0 grow-0 @md:mb-0", {
            "text-p2": o === "small",
            "text-h5": o === "large"
          })}>{p}</span>{d && <span className="whitespace-wrap mt-1 grow overflow-hidden text-p2 text-ellipsis text-primary-60">{d}</span>}</div></div><div className="flex min-w-fit shrink-0 @md:w-[calc(((1/6)*100%)-(--spacing(5)))] @md:items-center @md:justify-end">{u || f}<l.f viewBox={r.f.ChevronRight} width={10} height={undefined} style={{
          aspectRatio: "10 / 16"
        }} className="ms-1 scale-inline-100" /></div></n.default>;
  }]);
}, 622348, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(138914);
  var a = e.i(610963);
  var n = e.i(517172);
  var l = e.i(347706);
  var s = e.i(607191);
  e.s(["default", 0, ({
    items: e,
    headlineTag: o
  }) => {
    let [c, d] = (0, i.useState)(10);
    let {
      formatMessage: u
    } = (0, n.f)();
    return <div className={(0, r.q)(l.d, l.D)}><div className={(0, r.q)(l.y, l.x, "flex flex-col justify-center")}>{e.slice(0, c).map(e => <div className="w-full" key={e.id}><s.f headlineTag={o} position={e.title ?? ""} description={e.description ?? ""} url={e.url ?? ""} buttonText={e.buttonText} /></div>)}{c < e.length && <a.default className="mt-12 self-center" variant="accent-button" onClick={() => d(e => e + 10)}>{u({
            id: "OdrPWj",
            defaultMessage: [{
              type: 0,
              value: "Load more"
            }]
          })}</a.default>}</div></div>;
  }]);
}, 338732, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(265552);
  var i = e.i(138914);
  var a = e.i(315048);
  var n = e.i(991733);
  var l = e.i(60240);
  var s = e.i(568584);
  var o = e.i(242808);
  var c = e.i(517172);
  var d = e.i(859589);
  var u = e.i(335186);
  var m = e.i(536081);
  var p = e.i(469352);
  var f = e.i(157997);
  function _Component10({
    name: e,
    title: t,
    submitButtonText: a,
    successMessage: g,
    successContent: v,
    hideSuccessBackground: b,
    showSubmitAgainButton: y,
    marketingOptInEnabled: x,
    formRules: w,
    formFields: A,
    halfWidthClassName: E,
    contentfulDebugAttributes: L,
    analyticsPayload: N,
    authorizeSubmission: j,
    onSubmitError: S,
    onValidatedSubmit: C,
    renderForm: k
  }) {
    let {
      formatMessage: M,
      locale: I
    } = (0, c.f)();
    let _ = (0, n.Y)();
    let O = (0, m.f)();
    let T = (0, i.useRef)(null);
    let R = (0, l.f)();
    let {
      resetFormFieldGroups: D,
      updateFormFieldsWithGroups: P
    } = (0, o.f)({
      formRef: T
    });
    let B = P(A);
    let {
      hideSubmit: q,
      resetConditionalFields: K,
      conditionalFields: z,
      visibleFields: F
    } = (0, s.f)((0, p.r)(I, [...B]), w);
    let H = (0, f.R)((0, d.J)(I));
    return k({
      contentfulDebugAttributes: L,
      forwardedFormRef: T,
      conditionalFields: z,
      hasMultiColumnPadding: true,
      fields: (0, i.useMemo)(() => {
        let e = F.map(e => "__typename" in e ? (0, p.c)({
          field: e,
          effectiveLocale: (0, d.J)(I),
          halfWidthClassName: E
        }) : e);
        if (x && !q) {
          return [...e, ...R];
        } else {
          return e;
        }
      }, [E, I, x, q, R, F]),
      hideSubmit: q,
      authorizeSubmission: j,
      onSubmitError: S,
      onValidatedSubmit: C,
      analyticsIdentifier: e,
      analyticsPayload: N,
      title: t,
      submitLabel: a ?? M({
        id: "LDJeAS",
        defaultMessage: [{
          type: 0,
          value: "Submit"
        }]
      }),
      successMessage: _?.successContent ?? v ?? (g ? (0, r.documentToReactComponents)(g, H) : M({
        id: "zBbQ3K",
        defaultMessage: [{
          type: 0,
          value: "Thank you for your submission."
        }]
      })),
      hideSuccessBackground: b,
      showSubmitAgain: y,
      submitButtonVariant: "accent-button",
      formContainerClasses: "grid grid-cols-2 gap-x-6 gap-y-5",
      onReset: () => {
        K();
        D();
      },
      onSubmitSuccess: e => {
        u.f.logFormConversionIfEligible({
          conversionEvent: O,
          identifiers: {
            email: e.Email,
            phone: e.Phone_Form_Fill__c
          }
        });
        _?.onSubmitSuccess();
      }
    });
  }
  e.s(["MarketoFormFields", 0, _Component10, "default", 0, function ({
    formNumber: e,
    FormComponent: _Component1 = a.default,
    ...i
  }) {
    return <_Component10 {...i} renderForm={i => <_Component1 {...i} formId={e} />} />;
  }]);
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
  var a = e.i(7284);
  var n = e.i(138914);
  var l = e.i(610963);
  var s = e.i(453214);
  var o = e.i(757449);
  var c = e.i(901746);
  var d = e.i(131546);
  var u = e.i(138142);
  var m = e.i(517172);
  var p = e.i(347706);
  function f() {
    return (f = Object.assign.bind()).apply(null, arguments);
  }
  let _Component11 = function (e) {
    return n.createElement("svg", f({
      xmlns: "http://www.w3.org/2000/svg",
      width: 21,
      height: 21,
      fill: "none",
      viewBox: "0 0 21 21"
    }, e), t ||= n.createElement("path", {
      fill: "#000",
      d: "M14.25 11.75a1 1 0 1 1 0 2h-3a1 1 0 0 1 0-2zM6.235 6.893a1 1 0 0 1 1.372.342l1.5 2.5a1 1 0 0 1 0 1.03l-1.5 2.5a1 1 0 0 1-1.714-1.03l1.19-1.985-1.19-1.985a1 1 0 0 1 .342-1.372"
    }), r ||= n.createElement("path", {
      fill: "#000",
      d: "M7.555.191c1.85-.495 3.728 0 5.08 1.155a5.584 5.584 0 0 1 6.518 6.518 5.583 5.583 0 0 1-2.386 8.904 5.58 5.58 0 0 1-8.904 2.384 5.58 5.58 0 0 1-4.686-1.268l-.29-.27a5.58 5.58 0 0 1-1.541-4.978A5.58 5.58 0 0 1 .19 7.555l.117-.38A5.59 5.59 0 0 1 3.732 3.73 5.58 5.58 0 0 1 7.555.191m4.06 2.937a3.59 3.59 0 0 0-6.108 1.637 1 1 0 0 1-.741.74 3.592 3.592 0 0 0-1.638 6.11 1 1 0 0 1 .271 1.013A3.592 3.592 0 0 0 7.872 17.1l.137-.03a1 1 0 0 1 .876.301 3.59 3.59 0 0 0 6.107-1.637 1 1 0 0 1 .742-.74 3.59 3.59 0 0 0 1.638-6.11 1 1 0 0 1-.271-1.012 3.592 3.592 0 0 0-4.474-4.473 1 1 0 0 1-1.013-.271"
    }));
  };
  var g = e.i(558902);
  let _Component12 = () => <div className="flex items-center justify-center gap-3"><_Component11 width={24} height={24} aria-hidden="true" focusable="false" /><p className="text-p1">Codex</p></div>;
  e.s(["CodexPromptHeader", 0, _Component12, "default", 0, ({
    title: e,
    prompt: t,
    promptDisplay: r,
    promptQuery: f,
    attachmentFileNames: h,
    footnote: b,
    clickAction: y = "send",
    sendTarget: x = "chatgpt",
    hint: w,
    showCodexDownloadButton: A = false,
    showCodexHeader: E = false,
    variant: L = "regular",
    isCarouselItem: N = false,
    contentfulDebugAttributes: j
  }) => {
    let S;
    let C = (0, m.f)();
    let [k, M] = (0, n.useState)(false);
    let I = x === "codex";
    let _ = f || t;
    let O = (0, n.useMemo)(() => {
      if (!_) {
        return;
      }
      let e = new URLSearchParams();
      if (x === "chatgpt-work") {
        e.set("surface", "work");
      } else if (x === "chatgpt" && w) {
        e.set("hints", w);
      }
      e.set("prompt", _);
      return `${x === "codex" ? "codex://new" : "https://chatgpt.com/"}?${e.toString()}`;
    }, [w, _, x]);
    let T = L === "branded" || I ? undefined : j;
    (0, n.useEffect)(() => {
      if (!k) {
        return;
      }
      let e = setTimeout(() => {
        M(false);
      }, 2000);
      return () => clearTimeout(e);
    }, [k]);
    let R = y === "send" ? C.formatMessage({
      id: "2anWKT",
      defaultMessage: [{
        type: 0,
        value: "Send prompt"
      }]
    }) : C.formatMessage({
      id: "lvc3bw",
      defaultMessage: [{
        type: 0,
        value: "Copy prompt"
      }]
    });
    let D = (0, a.q)("group/prompt-card flex size-full flex-col rounded-md text-start transition-opacity duration-300", {
      [p.A]: !N && L !== "branded",
      "cursor-pointer": y !== "none"
    });
    let P = (0, a.q)("gap-4 p-4 flex flex-col", I ? "border-primary-12 bg-secondary-100 rounded-lg border shadow-[0_0_2px_0_rgba(0,0,0,0.05),0_4px_6px_0_rgba(0,0,0,0.02)]" : "bg-primary-4 rounded-lg");
    let B = (0, a.q)("flex w-full flex-col", {
      "gap-6": L !== "branded",
      "mx-auto w-full max-w-3/4 gap-8": L === "branded"
    });
    let q = (h || []).filter(Boolean);
    let K = y === "send" ? o.f : k ? c.f : d.f;
    let z = C.formatMessage({
      id: "RtjVqC",
      defaultMessage: [{
        type: 0,
        value: "Open in the Codex App"
      }]
    });
    let F = y === "send" || y === "copy" ? <g.f icon={<K {...y === "send" ? {
      viewBox: u.f.ArrowUp
    } : {}} className="text-secondary-100" width={12} height={undefined} style={{
      aspectRatio: y === "send" ? "12 / 16" : undefined
    }} />} tooltip={I && y === "send" ? z : undefined} /> : null;
    let H = <div className={P}>{e && <p className="text-p1 font-semibold text-pretty text-primary-100">{e}</p>}<p className="text-p2 whitespace-pre-line">{r ?? t}</p>{q.length > 0 && <div className="flex flex-wrap gap-2">{q.map((e, t) => <span className="rounded-full bg-primary-2 px-4 py-2 text-caption text-primary-60" key={`${e}-${t}`}>{e}</span>)}</div>}{b && <p className="text-2xs text-primary-60">{b}</p>}{F}</div>;
    S = y === "send" && O ? <s.default {...T} href={O} external={true} className={D} ariaLabel={R} target={x === "codex" ? "_self" : undefined}>{H}</s.default> : y === "copy" ? <button {...T} aria-label={R} className={D} onClick={() => {
      if (_) {
        navigator.clipboard.writeText(_);
        M(true);
      }
    }} type="button">{H}</button> : <div {...T} className={D}>{H}</div>;
    let $ = I ? <div {...L !== "branded" ? j : undefined} className={B}>{E && <_Component12 />}{S}{A && <div className="flex justify-center"><l.default variant={L === "branded" ? "accent-button" : "primary-button"} href="/codex-app/download" icon="arrow-down-open-base-download" iconPosition="right" analyticsAction="codex-prompt-card-download">{C.formatMessage({
            id: "nklhMn",
            defaultMessage: [{
              type: 0,
              value: "Download Codex App"
            }]
          })}</l.default></div>}</div> : S;
    if (L !== "branded") {
      return $;
    } else {
      return <div {...j} className={(0, a.q)("relative py-20", p.A)}><div className="absolute inset-0 overflow-hidden @md:rounded-lg"><img alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover object-[50%_30%]" src="https://cdn.openai.com/ctf-cdn/floral.jpg" /></div><div className="relative">{$}</div></div>;
    }
  }], 260896);
}, 64060, 876589, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(7284);
  var i = e.i(347706);
  e.s(["f", 0, function ({
    hostRef: e,
    canvasRef: a,
    artworkRef: n,
    sceneId: l,
    flushArticleTop: s,
    children: o,
    playbackControl: c,
    constrainHeight: d = false,
    fadeArtwork: u = true,
    background: m
  }) {
    return <section ref={e} className={(0, r.q)("group/animation-playback @container relative isolate grid aspect-320/153 min-h-110.5 w-full items-center overflow-clip max-[600px]:aspect-video max-[600px]:min-h-130", {
      "max-h-192": d,
      "in-[article]:-mt-[calc(var(--page-top-gap,0px)+(--spacing(10)))]": s
    })} style={{
      color: "#f5f6fb"
    }}><div ref={n} id={l} className="pointer-events-none absolute inset-0" aria-hidden="true" style={u ? {
        background: m,
        maskImage: "linear-gradient(to bottom, transparent, rgb(0 0 0 / 16%) 3%, rgb(0 0 0 / 52%) 7%, rgb(0 0 0 / 88%) 11%, #000 16%, #000 68%, rgb(0 0 0 / 88%) 75%, rgb(0 0 0 / 52%) 84%, rgb(0 0 0 / 16%) 92%, transparent)"
      } : {
        background: m
      }}>{a && <canvas ref={a} aria-hidden="true" className={(0, r.q)("pointer-events-none absolute inset-0 size-full", i.A)} />}</div>{o}<div className={(0, r.q)("absolute inset-e-4 top-4 z-30", i.A)} data-article-hero-copy-region="support">{c}</div></section>;
  }], 64060);
  e.s(["f", 0, function (e, t, r = 1, i = "offset") {
    let a = e < 600;
    let n = (i === "centered" ? Math.min(e * (a ? 0.42 : 0.4), t * (a ? 0.42 : 0.34), 240) : Math.min(e * 0.18, t * 0.14)) * r;
    return {
      x: i === "centered" ? a ? e - n / 3 : e / 2 : e * (a ? 0.72 : 0.46),
      y: t * (a ? 0.55 : 0.5),
      halfSize: n
    };
  }], 876589);
}, 471927, e => {
  "use strict";

  e.s(["f", 0, function (e, t, r, i = () => {}) {
    let a = document.createElement("div");
    Object.assign(a.style, {
      position: "absolute",
      inset: "0",
      pointerEvents: "none",
      maskSize: "100% 100%"
    });
    e.style.position = "absolute";
    e.style.left = e.style.top = "0";
    a.append(e);
    let n = false;
    let l = "";
    let s = 0;
    return {
      element: a,
      render(i, o, c, d, u, m) {
        if (n) {
          return;
        }
        let p = d * r * 2;
        a.style.opacity = String(u);
        if (m !== l) {
          a.style.maskImage = m;
          l = m;
        }
        e.style.transform = `translate(${o - p / 2}px, ${c - p / 2}px)`;
        if (p !== s) {
          e.style.width = e.style.height = `${p}px`;
          s = p;
        }
        t(i, d);
      },
      dispose() {
        if (!n) {
          n = true;
          a.remove();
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
  var a = e.i(552845);
  var n = e.i(49585);
  var l = e.i(184339);
  e.s(["StickyTableScrollable", 0, function ({
    children: e,
    className: s,
    ...o
  }) {
    let [c, d] = (0, i.useState)(null);
    let u = c === "fallback";
    let [m, p] = (0, n.f)({
      enabled: u
    });
    (0, i.useEffect)(() => {
      let e = p.current;
      if (!e || typeof ResizeObserver === "undefined") {
        return;
      }
      let t = typeof IntersectionObserver === "undefined" || window.CSS?.supports?.("(animation-timeline: --table-viewport) and (animation-range: exit-crossing 1px)") ? "overflow" : "fallback";
      let r = Array.from(e.querySelectorAll("table"));
      let i = new ResizeObserver(() => {
        d(e.scrollWidth > e.clientWidth ? t : "fits");
        let i = e.getBoundingClientRect().top;
        for (let e of r) {
          let t = e.tHead;
          if (!t) {
            continue;
          }
          let r = e.getBoundingClientRect();
          let a = t.getBoundingClientRect().height;
          e.style.setProperty("--table-header-height", `${a}px`);
          e.style.setProperty("--table-start", `${r.top - i}px`);
          e.style.setProperty("--table-travel", `${Math.max(0, r.height - a)}px`);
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
    }, [e, p]);
    (0, i.useEffect)(() => {
      let e = p.current;
      if (!e || !u || !m) {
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
    }, [m, u, p]);
    return <a.default {...o} ref={p} className={(0, r.q)(s, l.default.viewport, "scroll-mt-(--sticky-top,0px) [&_thead]:sticky [&_thead]:top-(--sticky-top,0px) [&_thead]:z-1", {
      [l.default.overflowing]: c === "overflow" || u,
      "overflow-visible mask-none": c === "fits"
    })}>{e}</a.default>;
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
  var a = e.i(767698);
  var n = e.i(643331);
  var l = e.i(117522);
  e.s(["f", 0, 6000], 646158);
  var s = e.i(400896);
  let o = (0, i.forwardRef)(({
    id: e,
    icon: i,
    label: o,
    className: c,
    active: d,
    countdown: u,
    variant: m = "primary",
    analyticsIdentifier: p,
    preloadResources: f,
    deeplinkId: h,
    ...g
  }, v) => {
    let b = f && (() => {
      for (let {
        href: e,
        ...t
      } of f) {
        (0, a.preload)(e, {
          fetchPriority: "low",
          ...t
        });
      }
    });
    return <button ref={v} type="button" role="tab" onMouseEnter={b} onFocus={b} aria-selected={d} aria-controls={`${e}-panel`} id={e} className={(0, r.q)(["text-cta", "min-h-10", "inline-flex", "items-center", "justify-center", "gap-1", "px-4", "py-3", "rounded-full", "whitespace-nowrap", "transition-[background-color,color]", "ease-curve-d", "duration-medium"], c, {
      "relative isolate overflow-hidden": d && u,
      "hover:bg-primary-12": !d || m === "primary",
      "bg-primary-4": d && m === "primary",
      "bg-primary-100 text-secondary-100 hover:bg-primary-80": d && m === "accent"
    })} {...g}>{d && u ? <span aria-hidden={true} className={(0, r.q)(s.default.countdown, "absolute inset-0 -z-10", m === "accent" ? "bg-secondary-12" : "bg-primary-12")} style={{
        animationDuration: "6000ms",
        animationDelay: `${-u.elapsedMs}ms`,
        animationPlayState: u.running ? "running" : "paused"
      }} key={u.elapsedMs} /> : null}{(0, l.l)(i) ? <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center"><n.f icon={i} width={20} className="shrink-0" /></span> : null}<span>{o}</span></button>;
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
  var a = e.i(552845);
  var n = e.i(347706);
  var l = e.i(114926);
  let s = (0, i.forwardRef)(({
    ariaLabel: e,
    children: s,
    stickyStyle: o = "none"
  }, c) => {
    let d = o !== "none";
    let u = (0, i.useRef)(null);
    let m = (0, i.useRef)(null);
    let [p, f] = (0, i.useState)(false);
    (0, i.useLayoutEffect)(() => {
      if (!d) {
        return;
      }
      let e = u.current;
      let t = m.current;
      if (!e || !t || typeof ResizeObserver === "undefined") {
        return;
      }
      let r = 0;
      let i = 0;
      let a = new ResizeObserver(a => {
        for (let n of a) {
          if (n.target === e) {
            r = n.contentRect.width;
          }
          if (n.target === t) {
            i = n.borderBoxSize[0].inlineSize;
          }
        }
        f(i > r);
      });
      a.observe(e);
      a.observe(t, {
        box: "border-box"
      });
      return () => a.disconnect();
    }, [d]);
    let h = d ? <div ref={m} className={(0, r.q)("flex w-max items-center gap-2", l.default.stickyContent)}>{s}</div> : <div className={(0, r.q)(n.A, "mx-auto w-max")}><div className="relative flex items-center gap-2 rounded-full border border-primary-12 p-1">{s}</div></div>;
    let g = <a.default ref={c} tag="nav" role="tablist" aria-label={e} edgeGutter={d && !p ? "0px" : "var(--tabs-gutter)"} edgeFade={d && !p ? "0px" : "var(--tabs-fade)"} className={(0, r.q)({
      "scroll-mt-32 py-1": !d
    })}>{h}</a.default>;
    if (!d) {
      return <div className="@container w-full"><div className={(0, r.q)(n.d, l.default.container)}><div className={l.default.region}>{g}</div></div></div>;
    }
    let v = <div className={(0, r.q)(n.A, l.default.pill, l.default.region, {
      [l.default.overflowing]: p
    })}>{g}</div>;
    return <div className={(0, r.q)("@container sticky top-[calc(var(--sticky-top)+var(--tabs-sticky-gap))] z-10 flex h-(--tabs-sticky-h) w-full items-center", {
      "bg-secondary-100": o === "full-width"
    })}><div ref={u} className={(0, r.q)(n.d, l.default.container)}>{v}</div></div>;
  });
  e.s(["f", 0, s]);
}, 563091, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(226099);
  var i = e.i(7284);
  var a = e.i(138914);
  var n = e.i(536925);
  var l = e.i(742918);
  var s = e.i(49585);
  var o = e.i(330941);
  let c = {
    staged: true,
    defer: () => () => {}
  };
  function _Component13() {
    (0, o.g)(false);
    return null;
  }
  function _Component14({
    contentKey: e,
    prerenderPanels: r = [],
    children: n,
    onReadyChange: l
  }) {
    let m = (0, a.useContext)(o.b);
    let p = m?.defer;
    let f = m?.staged ?? false;
    let h = (0, a.useRef)(0);
    let [g, v] = (0, a.useState)(false);
    let [b, y] = (0, a.useState)(e);
    let x = (0, a.useRef)(n);
    let w = (0, a.useRef)(null);
    let A = (0, a.useRef)(null);
    let [E, L] = (0, s.f)({
      enabled: r.length > 0 && typeof IntersectionObserver !== "undefined",
      onlyOnce: true,
      rootMargin: "800px 0px"
    });
    let N = (0, a.useRef)([]);
    let j = e !== b;
    let S = (0, a.useCallback)(() => {
      h.current++;
      v(true);
      let e = p?.();
      return () => {
        if (--h.current == 0) {
          v(false);
        }
        e?.();
      };
    }, [p]);
    let C = (0, a.useMemo)(() => ({
      defer: S,
      staged: true
    }), [S]);
    let k = (0, a.useMemo)(() => l && !j ? {
      defer: S,
      staged: f
    } : m, [S, l, f, m, j]);
    (0, a.useLayoutEffect)(() => {
      if (!j) {
        x.current = n;
      }
    }, [n, j]);
    (0, a.useLayoutEffect)(() => {
      if (!j || g || h.current > 0) {
        return;
      }
      let t = L.current;
      let r = w.current;
      let i = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      A.current = !f && !i && t && r && typeof t.animate == "function" ? {
        from: t.offsetHeight,
        to: r.offsetHeight
      } : null;
      x.current = n;
      y(e);
    }, [n, e, f, L, j, g]);
    (0, a.useLayoutEffect)(() => {
      let e = L.current;
      let t = w.current;
      let r = A.current;
      A.current = null;
      let i = window.matchMedia?.("(prefers-reduced-motion: reduce)");
      if (!e || !t || !r || r.from === r.to || f || i?.matches || typeof e.animate != "function") {
        return;
      }
      let {
        from: a,
        to: n
      } = r;
      let l = a < n ? "inset(-100vmax -100vmax 0)" : "none";
      let s = e.animate([{
        height: `${a}px`,
        clipPath: l
      }, {
        height: `${n}px`,
        clipPath: l
      }], {
        duration: 240,
        easing: "cubic-bezier(0.2, 0, 0, 1)"
      });
      N.current = [s];
      let o = () => s.cancel();
      if (i?.addEventListener) {
        i.addEventListener("change", o);
      } else {
        i?.addListener(o);
      }
      let c = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(([e]) => {
        if (e && Math.round(e.borderBoxSize[0]?.blockSize ?? e.contentRect.height) !== n) {
          o();
        }
      });
      c?.observe(t, {
        box: "border-box"
      });
      return () => {
        o();
        N.current = [];
        c?.disconnect();
        if (i?.removeEventListener) {
          i.removeEventListener("change", o);
        } else {
          i?.removeListener(o);
        }
      };
    }, [f, b, L]);
    (0, a.useLayoutEffect)(() => {
      if (!l || (l(e, false), j || g || h.current > 0)) {
        return;
      }
      let t = false;
      let r = requestAnimationFrame(() => {
        Promise.allSettled(N.current.map(e => e.finished)).then(() => {
          if (!t) {
            l(e, true);
          }
        });
      });
      return () => {
        t = true;
        cancelAnimationFrame(r);
      };
    }, [e, l, j, g]);
    let M = new Map();
    if (E) {
      for (let {
        key: e,
        content: t
      } of r) {
        M.set(e, t);
      }
    }
    M.set(b, j ? x.current : n);
    if (j) {
      M.set(e, n);
    }
    return <div ref={L} aria-busy={j} className="relative min-w-0">{Array.from(M, ([r, n]) => {
        let l = r !== b;
        let s = l && r !== e;
        return <o.b.Provider value={s ? c : l ? C : k} key={r}><div ref={r === e ? w : undefined} inert={l || undefined} className={(0, i.q)("flow-root min-w-0", {
            "invisible absolute top-0 w-full": l,
            "h-full overflow-clip": s
          })}><a.Suspense fallback={<_Component13 />}>{n}</a.Suspense></div></o.b.Provider>;
      })}</div>;
  }
  var m = e.i(517172);
  var p = e.i(278328);
  var f = e.i(669848);
  var h = e.i(272232);
  var g = e.i(646158);
  function v(e, t, r) {
    let i;
    let a;
    let n;
    i = e.querySelector("[role='tab']");
    a = i?.parentElement;
    n = e.querySelector("[role='tabpanel']:not([inert], [inert] *)");
    let l = [a, n?.querySelector("[data-tabs-autoplay-content]:not([inert], [inert] *)") ?? n].filter(e => e != null);
    if (!l.length) {
      return false;
    }
    let s = l.map(e => e.getBoundingClientRect());
    let o = Math.min(...s.map(e => e.left));
    let c = Math.max(...s.map(e => e.right));
    let d = Math.min(...s.map(e => e.top));
    let u = Math.max(...s.map(e => e.bottom));
    return t >= o && t <= c && r >= d && r <= u;
  }
  let b = e => e.analyticsIdentifier ?? e.deeplinkId ?? e.id;
  e.s(["default", 0, ({
    activeTab: e,
    autoplay: s = false,
    eyebrow: c,
    header: d,
    id: y,
    onChange: x,
    stickyStyle: w = "none",
    tabs: A,
    variant: E = "primary",
    contentfulDebugAttributes: L
  }) => {
    let N = (0, m.f)();
    let j = (0, p.k)();
    let S = (0, a.useContext)(o.b);
    let C = (0, a.useRef)(null);
    let k = (0, a.useRef)(null);
    let M = (0, a.useRef)(null);
    let I = (0, a.useRef)([]);
    let _ = (0, a.useRef)(new Set());
    let O = (0, a.useRef)(false);
    let {
      isIntersecting: T,
      ref: R
    } = (0, n.A)({
      threshold: 0.5
    });
    let [D, P] = (0, a.useState)(e ?? 0);
    let B = w !== "none";
    let q = s && A.length > 1;
    let K = A[D]?.id ?? "empty";
    let z = (0, a.useRef)(null);
    let F = (0, a.useRef)(false);
    let [H, $] = (0, a.useState)({
      key: "",
      ready: false
    });
    let {
      isIntersecting: U,
      ref: G
    } = (0, n.A)({
      threshold: 0.25
    });
    let V = (0, a.useMemo)(() => (0, r.Q)(z, G), [G]);
    let W = (0, a.useCallback)((e, t) => {
      $(r => r.key === e && r.ready === t ? r : {
        key: e,
        ready: t
      });
    }, []);
    let Y = (0, a.useCallback)(() => {
      let e = (D + 1) % A.length;
      F.current = true;
      P(e);
      x?.(e);
    }, [D, x, A.length]);
    let J = !S?.staged && H.key === K && H.ready;
    let Q = function ({
      enabled: e,
      contentKey: t,
      ready: r,
      inView: i,
      hoverTarget: n,
      onAdvance: l
    }) {
      let [s, o] = (0, a.useState)(false);
      let [c, d] = (0, a.useState)(false);
      let [u, m] = (0, a.useState)(false);
      let [p, f] = (0, a.useState)(true);
      let [h, b] = (0, a.useState)(false);
      let y = e && u && !p && !s;
      let [x, w] = (0, a.useState)({
        contentKey: t,
        ms: 0
      });
      let A = (0, a.useRef)({
        contentKey: t,
        ms: 0
      });
      let E = (0, a.useRef)(true);
      let L = (0, a.useRef)(null);
      let N = (0, a.useCallback)(() => o(true), []);
      let j = (0, a.useCallback)(() => {
        if (E.current) {
          o(true);
        }
      }, []);
      (0, a.useEffect)(() => {
        if (!e) {
          return;
        }
        let t = window.matchMedia("(prefers-reduced-motion: reduce)");
        let r = window.matchMedia("(hover: hover) and (pointer: fine)");
        let i = () => f(t.matches);
        let a = () => m(r.matches);
        let n = () => b(!document.hidden);
        i();
        a();
        n();
        t.addEventListener?.("change", i);
        r.addEventListener?.("change", a);
        document.addEventListener("visibilitychange", n);
        return () => {
          t.removeEventListener?.("change", i);
          r.removeEventListener?.("change", a);
          document.removeEventListener("visibilitychange", n);
        };
      }, [e]);
      (0, a.useEffect)(() => {
        if (!e) {
          return;
        }
        let t = () => {
          E.current = true;
        };
        let r = () => {
          E.current = false;
        };
        window.addEventListener("keydown", t, true);
        window.addEventListener("pointerdown", r, true);
        return () => {
          window.removeEventListener("keydown", t, true);
          window.removeEventListener("pointerdown", r, true);
        };
      }, [e]);
      (0, a.useEffect)(() => {
        let t = n.current;
        if (!e || s || !t) {
          return;
        }
        let r = e => {
          L.current = {
            x: e.clientX,
            y: e.clientY
          };
          if (y) {
            d(v(t, e.clientX, e.clientY));
          }
        };
        let i = () => {
          L.current = null;
          d(false);
        };
        if (y && L.current) {
          d(v(t, L.current.x, L.current.y));
        }
        t.addEventListener("mousemove", r);
        t.addEventListener("mouseleave", i);
        return () => {
          t.removeEventListener("mousemove", r);
          t.removeEventListener("mouseleave", i);
        };
      }, [y, t, e, n, r, s]);
      let S = y && r && i && h && !c;
      (0, a.useEffect)(() => {
        if (!e || A.current.contentKey !== t) {
          A.current = {
            contentKey: t,
            ms: 0
          };
        }
        let r = A.current;
        w({
          contentKey: t,
          ms: r.ms
        });
        if (!S) {
          return;
        }
        let i = performance.now();
        let a = window.setTimeout(l, Math.max(0, g.f - r.ms));
        return () => {
          window.clearTimeout(a);
          r.ms = Math.min(g.f, r.ms + performance.now() - i);
        };
      }, [t, e, l, S]);
      return {
        elapsedMs: x.contentKey === t ? x.ms : 0,
        running: S,
        stop: N,
        stopForKeyboardFocus: j
      };
    }({
      enabled: q,
      contentKey: K,
      ready: J,
      inView: U,
      hoverTarget: z,
      onAdvance: Y
    });
    let X = Q.stop;
    let Z = (0, a.useCallback)((e, t = false) => {
      let r = C.current;
      let i = I.current[e];
      if (!r || !i || r.scrollWidth <= r.clientWidth) {
        return;
      }
      let a = r.getBoundingClientRect();
      let n = i.getBoundingClientRect();
      let l = getComputedStyle(r);
      let s = a.left + (Number.parseFloat(l.scrollPaddingLeft) || 0);
      let o = a.right - (Number.parseFloat(l.scrollPaddingRight) || 0);
      let c = t && window.matchMedia("(width < 48rem)").matches;
      let d = l.direction === "rtl";
      let u = c ? d ? n.right - o : n.left - s : n.left < s ? n.left - s : Math.max(0, n.right - o);
      let m = r.scrollWidth - r.clientWidth;
      let p = Math.max(d ? -m : 0, Math.min(d ? 0 : m, r.scrollLeft + u));
      if (c || u) {
        r.scrollTo({
          left: p,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
        });
      }
    }, []);
    (0, a.useLayoutEffect)(() => {
      if (F.current) {
        F.current = false;
        Z(D);
      }
    }, [D, Z]);
    let ee = (0, a.useMemo)(() => A.some(e => !!e.content), [A]);
    (0, a.useEffect)(() => {
      let e;
      let t = j.substring(1);
      let r = A.findIndex(e => e.deeplinkId === t);
      if (r >= 0) {
        X();
        P(r);
        if (O.current) {
          O.current = false;
          return;
        }
        let e = B ? k.current : C.current;
        e?.scrollIntoView();
        return;
      }
      try {
        e = decodeURIComponent(t);
      } catch {
        return;
      }
      let i = A.findIndex(t => t.contentAnchorIds?.includes(e));
      let a = M.current;
      if (i < 0 || !a) {
        return;
      }
      let n = {
        behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
      };
      let l = document.getElementById(e);
      if (l && !l.closest("[inert]")) {
        if (a.contains(l)) {
          X();
          let e = Array.from(a.querySelectorAll("[role=\"tabpanel\"]")).find(e => e.contains(l));
          let t = A.findIndex(t => `${t.id}-panel` === e?.id);
          if (t >= 0) {
            P(t);
          }
          l.scrollIntoView(n);
        }
        return;
      }
      X();
      P(i);
      let s = () => {
        let t = document.getElementById(e);
        if (!!t && !!a.contains(t) && !t.closest("[inert]")) {
          o.disconnect();
          t.scrollIntoView(n);
        }
      };
      let o = new MutationObserver(s);
      o.observe(a, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["inert", "id"]
      });
      s();
      return () => o.disconnect();
    }, [j, B, X, A]);
    let et = (0, a.useCallback)((e, t, r) => () => {
      X();
      Z(e, true);
      if (r) {
        let e = `#${r}`;
        if (window.location.hash !== e) {
          O.current = true;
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
      f.f.logTabChanged({
        metadata: {
          index: String(e)
        },
        identifier: t
      });
    }, [D, B, x, Z, X]);
    (0, a.useEffect)(() => {
      P(t => e !== undefined && e !== t ? e : t);
    }, [e]);
    (0, a.useEffect)(() => {
      let e = A[D];
      if (!T || !e || q && (!U || !J)) {
        return;
      }
      let t = b(e);
      if (!_.current.has(t)) {
        _.current.add(t);
        f.f.logComponentVisibilityChanged({
          analyticsAction: t,
          metadata: {
            visible: "true",
            trigger: "auto",
            variant: "tab-panel"
          }
        });
      }
    }, [D, q, T, J, U, A]);
    let er = N.formatMessage({
      id: "Nf5Kj7",
      defaultMessage: [{
        type: 0,
        value: "Tabs"
      }]
    });
    let ei = A.map((e, r) => {
      let {
        id: a,
        label: n,
        deeplinkId: l,
        icon: s
      } = e;
      return <h.f id={a} icon={s} preloadResources={e.preloadResources} label={n} onClick={et(r, b(e), l)} className={(0, i.q)(B && "h-7! min-h-auto! px-2! py-0! md:h-auto! md:min-h-10! md:px-4! md:py-3!")} ref={e => {
        if (e) {
          I.current[r] = e;
        }
      }} active={D === r} countdown={q ? Q : undefined} variant={E} key={a} />;
    });
    let ea = <l.f ref={(0, r.Q)(C, R)} ariaLabel={er} stickyStyle={w}>{ei}</l.f>;
    let en = e => <div id={`${e.id}-panel`} role="tabpanel" aria-labelledby={e.id} className={(0, i.q)({
      "[--spacing-header-h:calc(var(--sticky-top)+var(--tabs-sticky-gap)+var(--tabs-sticky-h)+var(--tabs-sticky-stack-gap))]": B
    })} key={e.id}>{e.content}</div>;
    let el = ee ? <div ref={M}><_Component14 contentKey={K} prerenderPanels={A.filter(e => e.prerender).map(e => ({
        key: e.id,
        content: en(e)
      }))} onReadyChange={q ? W : undefined}>{A[D] && en(A[D])}</_Component14></div> : null;
    let es = B ? <div ref={k} className={(0, i.q)("flex scroll-mt-[calc(var(--sticky-top)+var(--tabs-sticky-gap))] flex-col gap-(--tabs-content-gap) [--tabs-content-gap:--spacing(8)]", "[--tabs-sticky-h:2.875rem] md:[--tabs-sticky-h:3.625rem]", {
      "[--tabs-sticky-gap:--spacing(4)] [--tabs-sticky-stack-gap:var(--tabs-content-gap)] md:[--tabs-sticky-gap:--spacing(6)]": w === "pill",
      "[--tabs-sticky-gap:0px] [--tabs-sticky-stack-gap:0px]": w === "full-width"
    })}>{ea}{el}</div> : ea;
    return <div {...L} id={y} ref={q ? V : undefined} className="flex flex-col gap-8" onFocusCapture={q ? Q.stopForKeyboardFocus : undefined} onKeyDown={e => {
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
      let i = e.key === "Home" ? 0 : e.key === "End" ? A.length - 1 : e.key === "ArrowRight" ? (t + r + A.length) % A.length : e.key === "ArrowLeft" ? (t - r + A.length) % A.length : null;
      if (i !== null) {
        e.preventDefault();
        I.current[i]?.click();
        I.current[i]?.focus({
          preventScroll: true
        });
      }
    }}>{d}{c ? <div className="flex flex-col gap-6"><p className="text-center text-meta text-primary-100">{c}</p>{es}</div> : es}{!B && el}</div>;
  }], 563091);
}, 237454, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(555771);
  var i = e.i(7284);
  var a = e.i(138914);
  var n = e.i(536925);
  var l = e.i(278328);
  var s = e.i(25027);
  var o = e.i(517172);
  var c = e.i(669848);
  var d = e.i(365360);
  var u = e.i(347706);
  var m = e.i(385814);
  var p = e.i(352490);
  var f = e.i(374909);
  var h = e.i(317339);
  let g = "testimonial-carousel";
  let v = "border-primary-12 bg-secondary-100 dark:border-primary-4 dark:bg-tertiary-100 relative rounded-md border shadow-[0_18px_60px_rgb(0_0_0/0.08)]";
  let b = (e, t, r) => {
    let i = Math.max(t - r, 0);
    if (i === 0) {
      return 0;
    } else {
      return Math.min(Math.max(e - 2, 0), i);
    }
  };
  let y = (e, t, r) => Math.min(Math.max(e, t), r);
  let x = e => !!e.triggerLogo?.file?.url;
  let w = e => `url(${JSON.stringify((0, m.P)(e))})`;
  let A = {
    renderNode: {
      [r.BLOCKS.PARAGRAPH]: (e, r) => <t.Fragment>{r}</t.Fragment>
    }
  };
  let E = ({
    testimonial: e,
    isActive: r,
    isCarouselItem: a,
    showAttribution: n,
    className: l
  }) => {
    let s;
    let c;
    let u = (0, o.f)();
    let m = a && !r;
    let p = e.image ?? e.triggerLogo;
    return <figure aria-hidden={m || undefined} aria-live={a && r ? "polite" : undefined} inert={!!m || undefined} className={(0, i.q)("col-start-1 row-start-1 grid gap-5 self-start transition-opacity duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]", l, {
      "opacity-100": !m,
      "pointer-events-none invisible opacity-0": m
    })}>{p ? <div data-testid="testimonial-carousel-card-header" className={(0, i.q)("flex items-center justify-between gap-5", {
        "mb-10": a,
        "mb-4": !a
      })}><span role="img" aria-label={(s = e.imageAlt?.trim(), c = e.triggerLogoAlt?.trim(), s || c || e.triggerLabel)} className={(0, i.q)("ms-2", e.imageDisplay === "avatar" ? "block size-[4rem] rounded-full bg-cover bg-center bg-no-repeat" : "dark:brightness-0 dark:invert block h-8 w-32 max-w-full bg-contain bg-left bg-no-repeat md:w-48")} style={{
          backgroundImage: w(p.file.url)
        }} /></div> : null}<blockquote className="relative ms-[0.5em] text-h5 font-medium tracking-tight text-pretty text-primary-100">{e.removeQuotes ? null : <span className="absolute inset-s-[-0.5em] top-0">“</span>}{(0, d.W)(e.testimonial) ? (0, h.E)(e.testimonial, u, A) : e.testimonial}{e.removeQuotes ? null : "”"}</blockquote>{n && e.attribution ? <figcaption className="ms-[0.5em] text-meta text-primary-60">{(0, d.W)(e.attribution) ? (0, h.E)(e.attribution, u, A) : e.attribution}</figcaption> : null}</figure>;
  };
  let L = ({
    currentLabel: e,
    previousAriaLabel: r,
    nextAriaLabel: a,
    isPreviousDisabled: n,
    onPrevious: l,
    onNext: o
  }) => <div data-testid="testimonial-carousel-controls" className="flex shrink-0 items-center gap-3"><span className="text-meta text-primary-60">{e}</span><div className="flex"><s.default icon="arrow-left-lg" variant="icon-transparent-button" size={32} rounded="sm" className={(0, i.q)({
        "active:scale-95": !n
      })} variantClassName={(0, i.q)("focus:outline-primary-44", {
        "text-btn-media-label": n,
        "text-primary-60 hover:bg-primary-4 hover:[&>svg]:opacity-60": !n
      })} disabled={n} ariaLabel={r} onClick={l} /><s.default icon="arrow-right-lg" variant="icon-transparent-button" size={32} rounded="sm" className="-ms-1 active:scale-95" variantClassName="text-primary-60 hover:bg-primary-4 hover:[&>svg]:opacity-60 focus:outline-primary-44" ariaLabel={a} onClick={o} /></div></div>;
  let N = ({
    eyebrow: e,
    testimonials: r,
    contentfulDebugAttributes: s
  }) => {
    let d = (0, o.f)();
    let m = (0, p.f)(d.locale);
    let f = (0, a.useRef)(null);
    let h = (0, a.useRef)(null);
    let A = (0, a.useRef)(null);
    let [N, j] = (0, a.useState)(0);
    let [S, C] = (0, a.useState)(0);
    let k = r.length;
    let M = (0, n.T)("(min-width: 48rem)", {
      defaultValue: true,
      initializeWithValue: false
    });
    let I = k === 2 && M;
    (0, a.useEffect)(() => {
      if (I) {
        h.current = null;
        A.current = null;
        C(0);
        j(0);
      }
    }, [I]);
    let _ = (0, a.useRef)(null);
    let O = (0, a.useCallback)(e => {
      if (!e.startsWith("#citation-top-")) {
        return;
      }
      let t = document.getElementById(e.slice(1));
      if (!t || !_.current?.contains(t)) {
        return;
      }
      let r = f.current;
      if (!I && r?.contains(t)) {
        let e = t.closest("figure");
        let i = e ? Array.from(r.querySelectorAll("figure")).indexOf(e) : -1;
        if (i >= 0) {
          h.current = null;
          A.current = i;
          C(i);
          j(i);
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
    (0, l.s)(O);
    let T = k > 1;
    let R = y(S, 0, Math.max(k - 1, 0));
    let D = (0, a.useCallback)(() => {
      let e = f.current;
      if (!e) {
        return;
      }
      let t = e.clientWidth || 1;
      let r = y((m === "rtl" ? -e.scrollLeft : e.scrollLeft) / t, 0, k - 1);
      let i = y(Math.round(r), 0, Math.max(k - 1, 0));
      let a = A.current;
      j(r);
      if (a !== null) {
        if (Math.abs(r - a) < 0.01) {
          A.current = null;
        }
        return;
      }
      if (i !== R && h.current?.targetIndex !== i) {
        h.current = {
          targetIndex: i,
          trigger: "scroll"
        };
        C(i);
      }
    }, [R, m, k]);
    let P = (0, a.useCallback)(() => {
      A.current = null;
      if (h.current?.trigger !== "scroll") {
        h.current = null;
      }
    }, []);
    (0, a.useEffect)(() => {
      let t = h.current;
      if (T && t !== null && t.targetIndex === R) {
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
    }, [R, e, T, k]);
    if (!r[0]) {
      return null;
    }
    let B = T && r.every(e => !x(e));
    let q = Math.min(k, 4);
    let K = k > q;
    let z = b(N, k, q);
    let F = b(R, k, q);
    let H = (N - z + 0.5) / q;
    let $ = {
      insetInlineStart: K ? `calc(${H * 100}% + ${(1 - H * 2) * 16}px)` : `${H * 100}%`
    };
    let U = `${k > 1 ? N * 100 / (k - 1) : 0}% 0`;
    let G = `${100 / k}% 100%`;
    let V = {
      transform: K ? `translate3d(-${z / k * 100}%, 0, 0)` : undefined,
      width: `${k / q * 100}%`
    };
    let W = {
      flex: `0 0 ${100 / k}%`
    };
    let Y = (e, t = "click") => {
      let r = (e + k) % k;
      let i = f.current;
      if (r !== R) {
        h.current = {
          targetIndex: r,
          trigger: t
        };
        C(r);
      }
      if (!i || i.clientWidth === 0) {
        A.current = null;
        j(r);
        return;
      }
      A.current = r;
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
      isCarouselItem: a = T,
      showAttribution: n = !!e.attribution,
      className: l
    } = {}) => <E testimonial={e} isActive={i} isCarouselItem={a} showAttribution={n} className={l} key={`${e.triggerLabel}-${r}`} />;
    return <section ref={_} {...s} className={(0, i.q)(u.d, u.D, "multi-columns:flex multi-columns:px-0")}><div className={u.x}>{e ? <div className="mb-3 flex items-center"><p className="text-meta text-primary-60">{e}</p></div> : null}{I ? <div data-testid="testimonial-carousel-split-grid" className="grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-5 overflow-x-auto md:grid-flow-row md:grid-cols-2 md:overflow-visible">{r.map((e, r) => <div className={(0, i.q)(v, "snap-start")} key={`${e.triggerLabel}-${r}`}><div className="px-6 py-8">{Q(e, r, {
                className: "h-full",
                isActive: true,
                isCarouselItem: false,
                showAttribution: true
              })}</div></div>)}</div> : <div data-testid="testimonial-carousel-carousel-view">{T ? <div className="mb-3 flex justify-end"><L currentLabel={d.formatMessage({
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
            })} previousAriaLabel={d.formatMessage({
              id: "gp5L2/",
              defaultMessage: [{
                type: 0,
                value: "Previous testimonial"
              }]
            })} nextAriaLabel={d.formatMessage({
              id: "Xdx00Y",
              defaultMessage: [{
                type: 0,
                value: "Next testimonial"
              }]
            })} isPreviousDisabled={R === 0} onPrevious={() => J(-1)} onNext={() => J(1)} /></div> : null}<div className={(0, i.q)(v, "px-6 py-8")}><div ref={f} data-testid="testimonial-carousel-scroll-region" onScroll={D} onTouchStart={P} onWheel={P} className={(0, i.q)("no-scrollbar relative scroll-smooth", {
              "snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain": T,
              "overflow-visible": !T
            })}><div className="sticky inset-s-0 top-0 grid w-full">{r.map((e, t) => Q(e, t))}</div>{T ? <div aria-hidden={true} className="flex h-0 w-full">{r.map((e, r) => <div className="h-px w-full shrink-0 snap-center snap-always" key={`${e.triggerLabel}-${r}-snap`} />)}</div> : null}</div>{T ? <span aria-hidden={true} data-testid="testimonial-carousel-tail" className="border-primary-12 bg-secondary-100 dark:border-primary-4 dark:bg-tertiary-100 -translate-inline-1/2 pointer-events-none absolute bottom-[-0.4rem] z-1 hidden size-3 rotate-45 rounded-xs border-e border-b md:block" style={$} /> : null}</div>{T ? <div className="relative mt-3 overflow-hidden" style={K ? {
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
              }}>{r.map((e, r) => <li className="min-w-0 px-1" style={W} key={`${e.triggerLabel}-${r}-mask`}><div className="flex min-h-11 w-full items-center justify-center rounded-full p-2 text-center text-caption text-balance text-primary-100">{e.triggerLabel}</div></li>)}</ul></div>}<ul className="relative flex" style={V} aria-label={d.formatMessage({
              id: "eGFx5g",
              defaultMessage: [{
                type: 0,
                value: "Testimonials"
              }]
            })}>{r.map((e, r) => {
                let a = r === R;
                let n = r >= F && r < F + q;
                let l = x(e);
                return <li className={(0, i.q)("min-w-0 px-1", {
                  "flex justify-center": l
                })} style={W} key={`${e.triggerLabel}-${r}`}><button type="button" aria-current={a} aria-label={d.formatMessage({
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
                  })} tabIndex={n ? undefined : -1} onClick={() => Y(r)} className={(0, i.q)("relative flex min-h-11 items-center justify-center bg-transparent p-2 text-center text-caption text-primary-60 transition-[background-color,color,opacity,transform] duration-short ease-curve-a focus-visible:z-1 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-primary-44 active:scale-98", {
                    "w-full rounded-full": !l,
                    "w-fit max-w-full rounded-sm": l,
                    "hover:bg-primary-4": !l,
                    "text-primary-100 md:text-primary-60": a && B,
                    "text-primary-100": a && !B,
                    "opacity-60 hover:opacity-100": l && !a,
                    "opacity-100": l && a
                  })}>{x(e) && e.triggerLogo ? <t.Fragment><span aria-hidden={true} className="block h-8 w-44 max-w-full bg-contain bg-center bg-no-repeat md:h-10 dark:brightness-0 dark:invert" style={{
                        backgroundImage: w(e.triggerLogo.file.url)
                      }} /><span className="sr-only">{e.triggerLabel}</span></t.Fragment> : <span className="text-balance">{e.triggerLabel}</span>}</button></li>;
              })}</ul></div> : null}</div>}</div></section>;
  };
  e.s(["TestimonialCarouselView", 0, N, "default", 0, ({
    testimonials: e,
    ...r
  }) => {
    let i = (0, a.useMemo)(() => e?.flatMap((e, t) => {
      let r;
      let i;
      let a;
      let n;
      if ((0, d.W)(e.testimonial)) {
        return [{
          testimonial: e.testimonial,
          ...((0, d.W)(e.attribution) ? {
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
          triggerLabel: (r = e.triggerName?.trim(), i = e.attribution ? (0, d.P)(e.attribution).join(" ").replace(f.f.footnote, "").replaceAll(/\s+/g, " ").trim() : "", a = e.triggerLogo?.title?.trim(), n = e.image?.title?.trim(), r || i || a || n || `Testimonial ${t + 1}`),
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
    return <N {...r} testimonials={i} />;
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
}, 174534, 77899, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(732790);
  var i = e.i(728260);
  var a = e.i(138914);
  function n() {
    return (n = Object.assign.bind()).apply(null, arguments);
  }
  let _Component16 = function (e) {
    return a.createElement("svg", n({
      xmlns: "http://www.w3.org/2000/svg",
      width: 16,
      height: 16,
      fill: "none",
      viewBox: "0 0 16 16"
    }, e), a.createElement("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M2 1.25c.192 0 .384.073.53.22l12 12a.75.75 0 1 1-1.06 1.06l-.809-.808c-.331.383-.82.615-1.334.615-.294 0-.596-.076-.88-.243L6.462 11.75h-2.13A2.083 2.083 0 0 1 2.25 9.667V6.333c0-.818.472-1.524 1.157-1.865L1.47 2.53A.75.75 0 0 1 2 1.25m9.207 11.55q.061.035.125.035a.25.25 0 0 0 .243-.2L4.69 5.75h-.356a.583.583 0 0 0-.583.583v3.334c0 .322.261.583.583.583h2.152c.253 0 .5.067.718.195z",
      clipRule: "evenodd",
      style: {
        fillOpacity: 1
      }
    }), a.createElement("path", {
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
  let _Component17 = function (e) {
    return a.createElement("svg", s({
      xmlns: "http://www.w3.org/2000/svg",
      width: 16,
      height: 16,
      fill: "none",
      viewBox: "0 0 16 16"
    }, e), a.createElement("path", {
      fill: "currentColor",
      fillRule: "evenodd",
      d: "M6.515 1.934a1.38 1.38 0 0 1 .811-.263c.732 0 1.424.575 1.424 1.42v9.818a1.417 1.417 0 0 1-2.324 1.09l-2.698-2.25H2A1.75 1.75 0 0 1 .25 10V6c0-.966.784-1.75 1.75-1.75h1.729l2.698-2.248zM1.75 5.999v4c0 .138.112.25.25.25h1.759c.29 0 .572.09.808.254l.099.075 2.584 2.154V3.267L4.666 5.42a1.42 1.42 0 0 1-.907.328H2a.25.25 0 0 0-.25.25",
      clipRule: "evenodd",
      style: {
        fillOpacity: 1
      }
    }), a.createElement("path", {
      fill: "currentColor",
      d: "M13.667 3.917c.195 0 .39.076.537.227A5.52 5.52 0 0 1 15.75 8a5.52 5.52 0 0 1-1.545 3.856.749.749 0 0 1-1.288-.523c0-.188.07-.377.212-.522A4.02 4.02 0 0 0 14.249 8a4.02 4.02 0 0 0-1.121-2.811.75.75 0 0 1 .539-1.273m-2.877.912c.22 0 .436.095.584.278a4.6 4.6 0 0 1 1.044 2.893 4.6 4.6 0 0 1-1.044 2.895.748.748 0 0 1-1.333-.472.75.75 0 0 1 .167-.472 3.1 3.1 0 0 0 .71-1.95 3.1 3.1 0 0 0-.71-1.95.75.75 0 0 1 .582-1.221",
      style: {
        fillOpacity: 1
      }
    }));
  };
  var c = e.i(7284);
  var d = e.i(517172);
  var u = e.i(406677);
  let m = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-100";
  let p = "inline-grid min-h-11 min-w-0 grid-cols-1 cursor-pointer rounded-full font-medium leading-[1.2] tracking-normal wrap-anywhere forced-colors:border forced-colors:border-[ButtonText]";
  let f = "col-start-1 row-start-1 flex items-center justify-center aria-hidden:invisible";
  function _Component15({
    controls: e,
    labels: a,
    playing: n,
    loading: l,
    onTogglePlay: s
  }) {
    let o = n || l;
    return <button type="button" className={(0, c.q)(p, m, "bg-[#0c0c0c] px-3.5 text-white hover:bg-[#292929] dark:inset-ring dark:inset-ring-primary-44")} aria-controls={e} onClick={s}><span aria-hidden={o} className={(0, c.q)(f, "gap-1")}><i.f aria-hidden="true" className="size-4 shrink-0" />{a.play}</span><span aria-hidden={!o} className={(0, c.q)(f, "gap-1")}>{l ? <span aria-hidden="true" className="mx-0.5 size-3 shrink-0 rounded-full border border-current border-e-transparent motion-safe:animate-spin" /> : <r.f aria-hidden="true" className="size-4 shrink-0" />}{a.pause}</span></button>;
  }
  e.s(["f", 0, function ({
    controls: e,
    labels: r,
    playing: i,
    loading: n,
    onTogglePlay: s,
    time: g,
    duration: v,
    seekLabel: b,
    seekDirection: y,
    onSeek: x,
    sound: w,
    onToggleSound: A
  }) {
    let E = (0, d.f)();
    let L = v < 2 ? g : Math.floor(g);
    let N = (0, a.useMemo)(() => {
      let e = (v < 2) * 2;
      function t(t) {
        let r = E.formatNumber(Math.floor(t / 60));
        let i = E.formatNumber(e ? t % 60 : Math.floor(t % 60), {
          minimumIntegerDigits: 2,
          minimumFractionDigits: e,
          maximumFractionDigits: e
        });
        return `${r}:${i}`;
      }
      return `${t(L)} / ${t(v)}`;
    }, [v, L, E]);
    return <div className="flex min-w-0 items-center gap-3 p-(--av-inset) leading-[1.4] @max-[761px]:grid @max-[761px]:grid-cols-[minmax(0,auto)_1fr_minmax(0,auto)] @max-[481px]:gap-2"><_Component15 controls={e} labels={r} playing={i} loading={n} onTogglePlay={s} /><input type="range" dir={y} className={(0, c.q)(u.default.seek, m, "m-0 h-11 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent @max-[761px]:col-span-full @max-[761px]:row-start-2 @max-[761px]:w-full")} min={0} max={v} step={0.01} value={g} aria-controls={e} aria-label={b} aria-valuetext={E.formatNumber(g, {
        style: "unit",
        unit: "second",
        unitDisplay: "long",
        maximumFractionDigits: 2
      })} onChange={e => x(e.currentTarget.valueAsNumber)} style={{
        "--progress": `${g / v * 100}%`
      }} /><span className="text-center whitespace-nowrap text-primary-60 tabular-nums" dir="ltr" aria-hidden="true">{N}</span><button type="button" className={(0, c.q)(p, m, "bg-primary-4 px-4 text-primary-100 hover:bg-primary-12 @max-[336px]:w-11 @max-[336px]:p-0")} aria-label={r.sound} title={r.sound} aria-controls={e} aria-pressed={w} onClick={A}><span aria-hidden={w} className={(0, c.q)(f, "gap-2")}><_Component16 aria-hidden="true" className="size-4 shrink-0" /><span className="@max-[336px]:hidden">{r.off}</span></span><span aria-hidden={!w} className={(0, c.q)(f, "gap-2")}><_Component17 aria-hidden="true" className="size-4 shrink-0" /><span className="@max-[336px]:hidden">{r.on}</span></span></button></div>;
  }], 174534);
  var g = e.i(347706);
  e.s(["f", 0, function ({
    label: e,
    caption: r,
    children: i,
    visibilityRef: n,
    dir: l
  }) {
    let s = (0, a.useId)();
    return <figure className={(0, c.q)("@container relative mx-auto w-full max-w-[984px] min-w-0 p-[clamp(12px,2.5vw,24px)] text-start font-sans text-[14px] leading-normal tracking-normal wrap-anywhere text-primary-100", g.A)} ref={n} dir={l} aria-label={e} aria-describedby={s}><div className="overflow-hidden rounded-[12px] border border-primary-100/16 bg-background [--av-inset:16px] @max-[401px]:[--av-inset:12px]">{i}</div><figcaption id={s} className="mt-2.5 tracking-[-0.005em] text-primary-60 [font:inherit]">{r}</figcaption></figure>;
  }], 77899);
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
  var a = e.i(154951);
  var n = e.i(174534);
  var l = e.i(77899);
  var s = e.i(536925);
  var o = e.i(678797);
  var c = e.i(54956);
  var d = e.i(122296);
  var u = e.i(517172);
  var m = e.i(245010);
  let p = [33, 67];
  function _Component18({
    label: e,
    offset: a,
    available: n
  }) {
    let l = (0, i.useRef)(null);
    let {
      width: o = 0
    } = (0, s.S)({
      ref: l
    });
    return <span ref={l} className={(0, r.q)("relative max-w-full px-1.5", {
      invisible: o > n
    })} style={{
      insetInlineStart: `${a}cqw`
    }}>{e}</span>;
  }
  let _Component19 = (0, i.memo)(function ({
    data: {
      scene: e,
      stages: a,
      dividers: n
    },
    frame: l,
    frameId: h,
    seen: g,
    sound: v
  }) {
    let [b, y] = (0, i.useState)(p);
    let [x, w] = b;
    let {
      width: A = 0
    } = (0, s.S)({
      ref: l
    });
    let E = x - p[0];
    let L = w - p[1];
    let N = [E, E + L, L];
    let j = (0, i.useRef)(null);
    let S = (0, u.f)();
    let C = [x, w - x, 100 - w];
    let k = S.formatList(C.map((e, t) => `${a[t]} ${S.formatNumber(e / 100, {
      style: "percent"
    })}`), {
      style: "narrow"
    });
    function M(e, t) {
      y(r => r[e] === t ? r : e === 0 ? [t, Math.max(r[1], t)] : [Math.min(r[0], t), t]);
    }
    function I(e) {
      let t = j.current;
      if (t?.id !== e.pointerId) {
        return;
      }
      let r = e.clientX - t.x;
      if (!r) {
        M(t.index, t.position);
        return;
      }
      let i = r * (t.endEdge - t.startEdge) > 0;
      let a = i ? t.endEdge : t.startEdge;
      let n = !!i * 100 - t.position;
      let l = Math.min(1, Math.abs(r / (a - t.x)));
      M(t.index, t.position + n * l);
    }
    return <t.Fragment><div aria-hidden="true" className="@container grid grid-cols-[33%_34%_33%] items-center justify-items-center overflow-hidden py-3 text-center text-[13px] leading-tight font-medium text-balance select-none @max-[481px]:text-xs">{a.map((e, r) => <_Component18 label={e} offset={N[r] / 2} available={C[r] >= (r === 1 ? 34 : 33) ? Infinity : A * C[r] / 100} key={r} />)}</div><div className="@container relative isolate aspect-video w-full overflow-hidden bg-[#141520]" id={h} ref={l} style={{
        "--av-scene-first": x,
        "--av-scene-second": w
      }}>{e.clips.map((e, i) => <c.f className={(0, r.q)(m.default.clip, "pointer-events-none absolute inset-0 size-full object-cover")} data-slice={i} aria-label={e.description} playsInline={true} muted={!v || i !== 2} preload="none" poster={g ? e.poster : undefined} key={e.src} />)}{b.map((e, i) => <div className={(0, r.q)(d.default.frame, m.default.control)} key={i}><div className={(0, r.q)(d.default.dragTarget, m.default.target)} onPointerDown={e => function (e, t) {
            if (j.current || !e.isPrimary || e.button !== 0) {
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
            let a = i.matches(":dir(rtl)");
            j.current = {
              id: e.pointerId,
              index: t,
              x: e.clientX,
              position: b[t],
              startEdge: a ? r.right : r.left,
              endEdge: a ? r.left : r.right
            };
          }(e, i)} onPointerMove={I} onPointerUp={I} onLostPointerCapture={e => {
            if (j.current?.id === e.pointerId) {
              j.current = null;
            }
          }}><input type="range" className={(0, r.q)(d.default.slider, "pointer-events-none size-full")} min={0} max={100} step="any" value={e} aria-label={n[i]} aria-valuetext={k} onChange={e => M(i, e.currentTarget.valueAsNumber)} /></div><div aria-hidden="true" className={(0, r.q)(m.default.marker, "pointer-events-none absolute inset-y-0 w-0")}><div className={(0, r.q)(d.default.divider, m.default.divider)} /><span className={(0, r.q)(d.default.handle, m.default.handle)} dir="ltr" /></div></div>)}<o.U overlay={true} color="light" /></div></t.Fragment>;
  });
  function _Component20({
    data: e
  }) {
    let {
      scene: s,
      labels: o
    } = e;
    let {
      clips: c,
      duration: d
    } = s;
    let [u, m] = (0, i.useState)(false);
    let p = (0, i.useId)();
    let {
      visibilityRef: f,
      isVisible: v
    } = (0, a.f)();
    let [b, y] = (0, i.useState)(false);
    (0, i.useEffect)(() => {
      if (v) {
        y(true);
      }
    }, [v]);
    let {
      frame: x,
      status: w,
      time: A,
      toggle: E,
      seek: L
    } = function (e, t, r) {
      let a = (0, i.useRef)(null);
      let n = (0, i.useRef)([]);
      let l = (0, i.useRef)(null);
      let [s, o] = (0, i.useState)(0);
      let [c, d] = (0, i.useState)("paused");
      let u = c === "loading" || c === "playing";
      let m = (0, i.useCallback)((e = "paused") => {
        if (l.current) {
          o(l.current.stop());
          l.current = null;
        }
        d(e);
      }, []);
      function p(r, i) {
        let s = Array.from(a.current?.querySelectorAll("video") ?? []);
        if (s.length !== e.length) {
          return;
        }
        n.current = s;
        let [c, ...u] = s;
        let p = new AbortController();
        let {
          signal: f
        } = p;
        let h = null;
        let g = i;
        function v() {
          h = null;
          s.forEach(e => e.pause());
        }
        function b() {
          if (!r || h || f.aborted || s.some(e => e.seeking || e.readyState < HTMLMediaElement.HAVE_FUTURE_DATA)) {
            return;
          }
          let e = Promise.all(s.map(e => e.play()));
          h = e;
          e.then(() => {
            if (h === e) {
              d("playing");
            }
          }).catch(() => {
            if (h === e) {
              m("error");
            }
          });
        }
        function y(e) {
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
          b();
        }
        l.current = {
          seek: y,
          stop() {
            p.abort();
            if (h) {
              g = c.currentTime;
            }
            v();
            for (let e of u) {
              if (Math.abs(e.currentTime - g) > 0.015) {
                e.currentTime = g;
              }
            }
            return g;
          }
        };
        d(r ? "loading" : "paused");
        s.forEach((r, i) => {
          r.addEventListener("error", () => m("error"), {
            signal: f
          });
          r.addEventListener("canplay", b, {
            signal: f
          });
          r.addEventListener("seeked", b, {
            signal: f
          });
          r.addEventListener("waiting", () => {
            if (!!h && !r.seeking && !(r.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA)) {
              d("loading");
              y(r.currentTime);
            }
          }, {
            signal: f
          });
          r.addEventListener("ended", () => {
            if (r.ended && h) {
              m();
              o(t);
            }
          }, {
            signal: f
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
            for (let e of u) {
              if (!e.seeking && Math.abs(e.currentTime - c.currentTime) > 0.12) {
                e.currentTime = c.currentTime;
              }
            }
          }
        }, {
          signal: f
        });
        y(i);
      }
      (0, i.useEffect)(() => () => {
        l.current?.stop();
        l.current = null;
        n.current.forEach(e => {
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
        frame: a,
        status: c,
        time: s,
        toggle: function () {
          m();
          if (!u) {
            p(true, s >= t ? 0 : s);
          }
        },
        seek: function (e) {
          if (u && e >= t) {
            m();
          }
          if (l.current) {
            l.current.seek(e);
          } else {
            p(false, e);
          }
        }
      };
    }(c, d, v);
    let N = Math.min(d, Math.round(A * 100) / 100);
    return <l.f label={s.label} caption={s.caption} visibilityRef={f}><_Component19 data={e} frame={x} frameId={p} seen={b} sound={u} /><n.f controls={p} labels={o} playing={w === "playing"} loading={w === "loading"} onTogglePlay={E} time={N} duration={d} seekLabel={o.seek} onSeek={L} sound={u} onToggleSound={() => m(e => !e)} /><div role="status" className={(0, r.q)({
        "px-(--av-inset) pb-(--av-inset) text-primary-60": w === "error",
        "sr-only": w !== "error"
      })}>{(w === "error" || w === "loading") && o[w]}</div></l.f>;
  }
  e.s(["default", 0, function ({
    data: e
  }) {
    let r = e?.scene;
    if (e?.labels && e.stages?.length === 3 && e.dividers?.length === 2 && r && Number.isFinite(r.duration) && !(r.duration <= 0) && Array.isArray(r.clips) && r.clips.length === 3 && r.clips.every(e => e?.src && e.poster)) {
      return <_Component20 data={e} key={r.clips.map(e => e.src).join("\n")} />;
    } else {
      return null;
    }
  }], 32461);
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
  let a = function (e) {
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
  var n = e.i(163607);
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
  var d = e.i(7284);
  var u = e.i(536925);
  var m = e.i(678797);
  var p = e.i(54956);
  var f = e.i(517172);
  var h = e.i(352490);
  var g = e.i(174534);
  var v = e.i(77899);
  var b = e.i(57325);
  let y = b.default.length / 2 - 1;
  let x = e => [b.default[e * 2], b.default[e * 2 + 1]];
  let w = {
    yaw: 0.48,
    elevation: 0.64
  };
  let A = {
    yaw: 0,
    elevation: Math.PI / 2
  };
  let E = [31, 64, 103, 138, 170, 206, 237, 276, 305, 343, 369, 406, 437, 475, 504, 541, 573];
  let L = [46, 90, 124, 158, 191, 225, 260, 294, 328, 360, 391, 425, 459, 492, 526, 564, 595, 610, 623, 640, 650];
  let N = [0, ...E, ...L, y].sort((e, t) => e - t);
  let j = 614 / 1070;
  function S(e) {
    let t = e === 0 ? 1.9 : e === E[0] ? 2.65 : +!!E.includes(e);
    return (1 / ((x(e)[1] - 255 + j * 850) / (j - t / 10.97)) - 1 / 850) / (1 / 1920 - 1 / 850);
  }
  let C = [];
  function k(e) {
    return C[e] ??= function (e) {
      let t = Math.max(1, N.findIndex(t => t >= e));
      let r = N[t - 1];
      let i = N[t];
      let a = (e - r) / (i - r);
      let n = S(r) * (1 - a) + S(i) * a;
      let l = 1 / ((1 - n) / 850 + n / 1920);
      let s = 10.97 / l;
      let [o, c] = x(e);
      return [(o - 960) * s, (n * 2 - 1) * 11.885, Math.max(0, (255 + j * (l - 850) - c) * s)];
    }(e);
  }
  function M(e, t, r, i, a) {
    e.beginPath();
    for (let [r, i] of t) {
      e.lineTo(r, i);
    }
    if (a) {
      e.closePath();
      e.fillStyle = a;
      e.fill();
    }
    e.strokeStyle = r;
    e.lineWidth = i;
    e.stroke();
  }
  let I = "#effca3";
  function _(e, [t, r], i) {
    e.beginPath();
    e.arc(t, r, i, 0, Math.PI * 2);
    e.fillStyle = I;
    e.fill();
    e.strokeStyle = "#32431980";
    e.lineWidth = 1.5;
    e.stroke();
  }
  function O(e, t) {
    return t.map(t => typeof t == "number" ? {
      label: e,
      start: t,
      length: 0.06
    } : {
      label: e,
      start: t[0],
      length: t[1]
    });
  }
  let T = {
    hits: O("hit", [1.32, 2.72, 4.35, 5.83, 7.15, 8.6, 9.97, 11.56, 12.79, 14.33, 15.44, 16.93, 18.28, 19.86, 21.08, 22.64, 23.97, 25.45]),
    bounces: O("bounce", [2, 3.78, 5.2, 6.66, 8.04, 9.43, 10.89, 12.29, 13.73, 15.01, 16.35, 17.76, 19.19, 20.56, 22.02, 23.55, 24.83]),
    shoes: O("shoe", [[2.26, 0.4], [3.31, 0.38], [4.91, 0.72], [6.81, 0.27], [7.64, 0.24], [9.55, 0.22], [10.49, 0.31], [12.4, 0.22], [16.02, 0.41], [18.86, 0.26], [21.71, 0.25], [23.66, 0.18]]),
    grunts: O("grunt", [[2.76, 0.38], [4.39, 0.47], [5.88, 0.38], [8.65, 0.37], [10.01, 0.46], [11.59, 0.41], [12.83, 0.41], [14.37, 0.46], [15.48, 0.43], [16.96, 0.48], [18.32, 0.48], [19.9, 0.39], [21.12, 0.46], [22.68, 0.49], [24, 0.48], [25.13, 0.43]]),
    crowd: O("reaction", [[26.01, 1.93]]),
    commentary: [{
      label: "firstLine",
      start: 0,
      length: 1.62
    }, {
      label: "lastLine",
      start: 27.05,
      length: 1
    }]
  };
  let R = [{
    label: "serve",
    start: 0
  }, {
    label: "wide",
    start: 16.65
  }, {
    label: "final",
    start: 23.25
  }];
  var D = e.i(154951);
  var P = e.i(544584);
  let B = [{
    label: "recorded",
    camera: null
  }, {
    label: "study",
    camera: w
  }, {
    label: "overhead",
    camera: A
  }];
  let q = Object.keys(T);
  let K = e => `${e * 100 / 28.062}cqw`;
  let z = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-100";
  let F = "inline-flex min-h-11 min-w-0 cursor-pointer items-center justify-center gap-2 rounded-full leading-[1.3] wrap-anywhere";
  let H = "bg-primary-4 px-4 py-2 text-primary-100 hover:bg-primary-12";
  let $ = "absolute inset-0 block size-full";
  let U = (0, r.memo)(function ({
    name: e,
    labels: i,
    replay: a,
    selected: n
  }) {
    let l = (0, f.f)();
    let s = T[e];
    let [o, c] = (0, r.useState)(0);
    return <t.Fragment><span>{i[e]}</span><div className={(0, d.q)(P.default.lane, P.default[e], "@container relative mx-2 min-h-8 self-stretch")} role="toolbar" aria-label={i[e]} dir="ltr" onKeyDown={e => {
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
        }(e, o, s.length);
        if (t !== null) {
          e.preventDefault();
          e.currentTarget.querySelectorAll("button")[t].focus();
        }
      }}>{s.map((e, r) => {
          let u = l.formatNumber(e.start, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          });
          let m = i.replayEvent.replace("{event}", i[e.label]).replace("{time}", i.seconds.replace("{time}", u));
          let p = r === 0 ? 0 : (s[r - 1].start + e.start) / 2;
          let f = r === s.length - 1 ? 28.062 : (s[r + 1].start + e.start) / 2;
          return <button type="button" className={(0, d.q)(P.default.mark, z, "absolute inset-y-0 cursor-pointer")} title={m} aria-label={m} aria-current={n === e.start || undefined} tabIndex={o === r ? 0 : -1} onFocus={() => c(r)} style={{
            "--at": K(e.start),
            "--length": K(e.length),
            "--left": K(p),
            "--right": K(f)
          }} onClick={() => a(e.start)} key={e.start} />;
        })}</div></t.Fragment>;
  });
  function G({
    src: e,
    poster: i,
    labels: l
  }) {
    let o = (0, r.useId)();
    let b = (0, f.f)();
    let j = (0, h.f)(b.locale);
    let [S, C] = (0, r.useState)(null);
    let O = S ? S.elevation === A.elevation ? "overhead" : "study" : "recorded";
    let [T, K] = (0, r.useState)(true);
    let [V, W] = (0, r.useState)(true);
    let Y = T ? s : c;
    let [J, Q] = (0, r.useState)(null);
    let {
      time: X,
      playing: Z,
      loading: ee,
      error: et,
      visibilityRef: er,
      seen: ei,
      videoProps: ea,
      play: en,
      toggle: el,
      seek: es
    } = function () {
      let e = (0, r.useRef)(null);
      let t = (0, r.useRef)(null);
      let [i, a] = (0, r.useState)(0);
      let [n, l] = (0, r.useState)("paused");
      let s = n === "playing";
      let {
        visibilityRef: o,
        isVisible: c
      } = (0, D.f)();
      let [d, u] = (0, r.useState)(false);
      (0, r.useEffect)(() => {
        if (c) {
          u(true);
        } else if (e.current && !e.current.paused) {
          e.current.pause();
        }
      }, [c]);
      let m = (0, r.useCallback)(r => {
        let i = e.current;
        if (i) {
          a(r);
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
      let p = (0, r.useCallback)(t => {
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
      let f = (0, r.useCallback)((e, r) => {
        if (t.current === null && !e.seeking) {
          a(r);
        }
      }, []);
      (0, r.useEffect)(() => {
        let t;
        let r = e.current;
        if (!r || !s) {
          return;
        }
        if (r.requestVideoFrameCallback) {
          let e = (i, a) => {
            f(r, a.mediaTime);
            t = r.requestVideoFrameCallback(e);
          };
          t = r.requestVideoFrameCallback(e);
          return () => r.cancelVideoFrameCallback(t);
        }
        let i = () => {
          f(r, r.currentTime);
          t = requestAnimationFrame(i);
        };
        t = requestAnimationFrame(i);
        return () => cancelAnimationFrame(t);
      }, [s, f]);
      return {
        visibilityRef: o,
        seen: d,
        time: i,
        playing: s,
        loading: n === "loading",
        error: n === "error",
        seek: m,
        play: p,
        toggle: () => {
          if (e.current && !e.current.paused) {
            e.current.pause();
          } else {
            p();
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
            a(28.062);
          },
          onSeeked: () => {
            let t = e.current;
            if (t) {
              f(t, t.currentTime);
            }
          },
          onTimeUpdate: () => {
            let t = e.current;
            if (t && (t.paused || Math.abs(t.currentTime - i) > 0.12)) {
              f(t, t.currentTime);
            }
          }
        }
      };
    }();
    let eo = S || T ? Math.min(y, Math.max(0, Math.floor(X * 24 + 0.0001))) : 0;
    let ec = (0, r.useRef)(null);
    let {
      width: ed = 1280
    } = (0, u.S)({
      ref: ec
    });
    let eu = (0, r.useRef)(null);
    (0, r.useLayoutEffect)(() => {
      if (ec.current && ei) {
        (function (e, t, r, i, a) {
          let n = e.getContext("2d");
          if (!n || !a) {
            return;
          }
          let l = Math.max(4, e.width * 3 / a);
          n.clearRect(0, 0, e.width, e.height);
          n.save();
          n.lineJoin = "round";
          n.lineCap = "round";
          if (r) {
            (function (e, t, r, i, a) {
              let n = Math.cos(r.yaw);
              let l = Math.sin(r.yaw);
              let s = Math.sin(r.elevation);
              let o = Math.cos(r.elevation);
              let c = 17.8 + o * 15;
              let d = Math.min(1, o / Math.cos(w.elevation));
              let u = e.canvas.width / 2 - d * 30 - o * 35;
              let m = e.canvas.height / 2 + d * 27 - o * 56;
              function p([e, t, r]) {
                let i = t * n - e * l;
                let a = c / (1 - (i * o + r * s) / 50);
                return [u + (e * n + t * l) * a, m + (i * s - r * o) * a];
              }
              let f = "#f4f7ee";
              function h(t, r, i = f, a = 2) {
                M(e, [p(t), p(r)], i, a);
              }
              function g(t, r, i, a = i) {
                M(e, [p([-t, -r, 0]), p([t, -r, 0]), p([t, r, 0]), p([-t, r, 0])], a, 2.5, i);
              }
              g(8.75, 17.75, "#345758");
              g(5.485, 11.885, "#57618e", f);
              for (let e of [-1, 1]) {
                let t = e * 4.115;
                let r = e * 6.4;
                h([t, -11.885, 0], [t, 11.885, 0]);
                h([-4.115, r, 0], [4.115, r, 0]);
                h([0, e * 11.885, 0], [0, e * 11.705, 0]);
              }
              h([0, -6.4, 0], [0, 6.4, 0]);
              M(e, [p([-6.4, 0, 0]), p([6.4, 0, 0]), p([6.4, 0, 1.07]), p([-6.4, 0, 1.07])], "#ffffff40", 1, "#15242fc9");
              for (let e = -15; e <= 15; e++) {
                h([e * 0.4, 0, 0], [e * 0.4, 0, 1.07], "#ffffff40", 1);
              }
              for (let e = 1; e < 4; e++) {
                h([-6.4, 0, e * 1.07 / 4], [6.4, 0, e * 1.07 / 4], "#ffffff40", 1);
              }
              for (let e of [-6.4, 6.4]) {
                h([e, 0, 0], [e, 0, 1.07], f, 3);
              }
              h([-6.4, 0, 1.07], [6.4, 0, 1.07], f, 3);
              let v = k(t);
              e.beginPath();
              e.arc(...p([v[0], v[1], 0]), 5, 0, Math.PI * 2);
              e.fillStyle = "#13232666";
              e.fill();
              if (i) {
                let r = E.findLast(e => e <= t) ?? 0;
                let i = Array.from({
                  length: (E.find(e => e > t) ?? y) - r + 1
                }, (e, t) => p(k(r + t)));
                e.setLineDash([5, 8]);
                M(e, i, "#ffffff99", 2);
                e.setLineDash([]);
                M(e, i.slice(Math.max(0, t - r - 16), t - r + 1), I, 4);
                let a = N.findLast(e => e <= t && e !== y);
                if (a && t - a < 12) {
                  let r = (t - a) / 12;
                  e.globalAlpha = 1 - r;
                  e.beginPath();
                  e.arc(...p(k(a)), 10 + r * 15, 0, Math.PI * 2);
                  e.strokeStyle = L.includes(a) ? "#ffc582" : I;
                  e.lineWidth = 3;
                  e.stroke();
                  e.globalAlpha = 1;
                }
              }
              _(e, p(v), a);
            })(n, t, r, i, l);
          } else if (i) {
            var s;
            let r;
            let i;
            n.scale(e.width / 1920, e.height / 1080);
            s = l * 1920 / e.width;
            r = Math.max(0, t - 6);
            (i = n.createLinearGradient(...x(r), ...x(t))).addColorStop(0, "#efffb100");
            i.addColorStop(0.5, "#e4fa91a6");
            i.addColorStop(1, I);
            M(n, Array.from({
              length: t - r + 1
            }, (e, t) => x(r + t)), i, 4.6);
            _(n, x(t), s);
          }
          n.restore();
        })(ec.current, eo, S, T, ed);
      }
    }, [eo, ei, S, T, ed]);
    let em = (0, r.useCallback)(e => {
      Q(e);
      en(Math.max(0, e - 0.3));
    }, [en]);
    return <v.f visibilityRef={er} dir={j} label={l.title} caption={l.disclosure}><div className="relative aspect-video overflow-hidden bg-[#16252e]" id={o}><p.f {...ea} className={$} playsInline={true} preload="none" poster={ei ? i : undefined} src={e} muted={!V} aria-hidden={!!S} aria-label={l.video} /><canvas ref={ec} width={1280} height={720} aria-hidden={!S} role={S ? "img" : undefined} aria-label={S ? l.court : undefined} className={(0, d.q)($, S ? "cursor-grab touch-pan-y bg-[linear-gradient(#172c35,#26464a)] active:cursor-grabbing" : "pointer-events-none")} onPointerDown={e => {
          if (S && e.isPrimary && e.button === 0) {
            e.currentTarget.setPointerCapture(e.pointerId);
            eu.current = {
              x: e.clientX,
              y: e.clientY,
              camera: S
            };
          }
        }} onPointerMove={e => {
          if (!eu.current || !e.currentTarget.hasPointerCapture(e.pointerId)) {
            return;
          }
          let t = eu.current;
          let r = e.currentTarget.clientWidth;
          C({
            yaw: t.camera.yaw + (e.clientX - t.x) * Math.PI * 2 / r,
            elevation: Math.max(0.16, Math.min(Math.PI / 2, t.camera.elevation + (e.clientY - t.y) * Math.PI / r))
          });
        }} onLostPointerCapture={() => {
          eu.current = null;
        }} />{S && <div className="absolute inset-e-2 bottom-2 flex gap-1" role="group" aria-label={l.camera}>{["left", "right"].map(e => {
            let _Component21 = e === "left" ? n.f : a;
            return <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-full bg-black/50 text-white hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" aria-label={l[e]} title={l[e]} onClick={() => C({
              ...S,
              yaw: S.yaw + (e === "left" ? 1 : -1) * Math.PI / 12
            })} key={e}><_Component21 width={16} height={16} aria-hidden="true" /></button>;
          })}</div>}<m.U overlay={true} color="light" /></div><g.f controls={o} labels={l} playing={Z} loading={ee} onTogglePlay={() => {
        Q(null);
        el();
      }} time={X} duration={28.062} seekLabel={l.position} seekDirection="ltr" onSeek={e => {
        Q(null);
        es(e);
      }} sound={V} onToggleSound={() => W(e => !e)} /><div className="px-(--av-inset)">{et && <p role="alert">{l.error}</p>}<div className="flex flex-wrap items-center gap-2 border-b border-primary-12 pb-(--av-inset)"><span id={o + "-views"} className="me-1 text-primary-60 @max-[560px]:sr-only">{l.views}</span><div className="grid min-w-0 grid-flow-col gap-0.5 rounded-full bg-primary-4 px-1 @max-[441px]:w-full @max-[336px]:text-[13px]" role="group" aria-labelledby={o + "-views"}>{B.map(e => <button className={(0, d.q)(F, z, P.default.preset, "relative isolate p-3 text-balance hyphens-auto text-primary-60 hover:text-primary-100 aria-pressed:text-primary-100 @max-[441px]:px-[5px] @max-[336px]:px-[3px]")} type="button" aria-pressed={O === e.label} aria-controls={o} onClick={() => {
              eu.current = null;
              C(e.camera);
            }} key={e.label}>{l[e.label]}</button>)}</div><button type="button" className={(0, d.q)(F, z, H, "@max-[441px]:mx-auto", {
            "inset-ring inset-ring-primary-44": T
          })} aria-pressed={T} aria-controls={o} title={l.path} onClick={() => K(e => !e)}><Y className="shrink-0" width={16} height={16} aria-hidden="true" />{l.path}</button></div><div className="my-(--av-inset) grid grid-cols-[112px_minmax(0,1fr)] items-center gap-x-5 leading-[1.3] text-primary-60 @max-[481px]:grid-cols-[min(96px,32%)_minmax(0,1fr)] @max-[481px]:gap-x-3" role="group" aria-label={l.events} style={{
          "--time": `${X * 100 / 28.062}%`
        }}>{q.map(e => <U name={e} labels={l} replay={em} selected={J} key={e} />)}</div><div className="flex flex-wrap items-center gap-2 pb-(--av-inset) @max-[481px]:items-stretch @max-[481px]:gap-1.5" role="group" aria-label={l.passages}>{R.map(e => <button className={(0, d.q)(F, z, H, "@max-[481px]:block @max-[481px]:flex-[1_1_min-content] @max-[481px]:p-1.5 @max-[481px]:text-balance @max-[481px]:wrap-break-word")} type="button" onClick={() => {
            Q(null);
            en(e.start);
          }} key={e.label}>{l[e.label]}</button>)}</div></div></v.f>;
  }
  e.s(["default", 0, function ({
    data: e
  }) {
    if (e?.src && e.poster && e.labels?.seconds && e.labels.replayEvent) {
      return <G {...e} key={e.src} />;
    } else {
      return null;
    }
  }], 61109);
}, 60240, 801625, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(138914);
  var i = e.i(453214);
  var a = e.i(113444);
  var n = e.i(517172);
  let l = ["CA", "AU", "BR", "DO", "EC", "IN", "JP", "MY", "NG", "PK", "PH", "TW", "TH", "AE", "US", "NO"];
  let s = ["ID", "NZ", "SA", "KR", "TR", "VN", "CO", "PE", "CL", "DE"];
  let o = [];
  let c = ["GR", "RU", "ES"];
  function d(e) {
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
  e.s(["f", 0, d], 801625);
  let u = (e, r) => r === "auto-opt-out" ? e({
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
    } = (0, a.f)();
    let {
      formatMessage: t
    } = (0, n.f)();
    return (0, r.useMemo)(() => {
      let r = {
        type: "hidden",
        name: "mkto_ip_country_form_fill",
        defaultValue: e
      };
      let i = d(e);
      if (i === "omitted") {
        return [r];
      } else if (i === "auto-opt-out") {
        return [{
          type: "checkbox",
          name: "mkto_email_operational_opt_out",
          options: [{
            label: u(t, i),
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
            label: u(t, i),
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
  var a = e.i(7284);
  var n = e.i(138914);
  var l = e.i(25027);
  var s = e.i(453214);
  var o = e.i(678797);
  var c = e.i(517172);
  var d = e.i(859589);
  var u = e.i(347706);
  var m = e.i(157997);
  var p = e.i(390330);
  var f = e.i(78877);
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
      source: b,
      style: y,
      fullWidth: x,
      inheritParentWidth: w = false,
      allowFullscreen: A = false,
      resizeToContent: E = false,
      madeWithChatGPTBadge: L
    } = {},
    localizedRichTextItems: N
  }) => {
    let {
      playerRef: j,
      iframeRef: S,
      buttonRef: C,
      supported: k,
      isFullscreen: M,
      expanded: I,
      toggle: _,
      notifyDemo: O
    } = function (e) {
      let t = (0, n.useRef)(null);
      let r = (0, n.useRef)(null);
      let i = (0, n.useRef)(null);
      let a = (0, n.useRef)(null);
      let [l, s] = (0, n.useState)(false);
      let [o, c] = (0, n.useState)(false);
      let [d, u] = (0, n.useState)(false);
      let m = o || d;
      (0, f.f)(d, "[popover]");
      let p = () => {
        let e = a.current;
        if (e?.isConnected && document.activeElement !== e) {
          e.focus({
            preventScroll: true
          });
        }
        a.current = null;
      };
      (0, n.useEffect)(() => {
        let r = t.current;
        if (!e || !r) {
          return;
        }
        s(!!r.requestFullscreen || !!r.showPopover);
        let i = () => {
          let e = document.fullscreenElement === r;
          c(e);
          if (!e && document.fullscreenElement === null) {
            p();
          }
        };
        document.addEventListener("fullscreenchange", i);
        return () => document.removeEventListener("fullscreenchange", i);
      }, [e]);
      (0, n.useEffect)(() => {
        let e = t.current;
        if (!d || !e) {
          return;
        }
        e.popover = "manual";
        e.showPopover();
        if (!e.contains(document.activeElement)) {
          i.current?.focus({
            preventScroll: true
          });
        }
        let a = [];
        for (let t = e; t.parentElement && t !== document.body; t = t.parentElement) {
          for (let e of t.parentElement.children) {
            if (e !== t && e instanceof HTMLElement && !e.inert) {
              e.inert = true;
              a.push(e);
            }
          }
        }
        let n = e => {
          if (e.key === "Escape" && !e.defaultPrevented) {
            u(false);
          }
        };
        let l = e => {
          let t = r.current;
          if (t && e.source === t.contentWindow && e.origin === new URL(t.src).origin && e.data?.type === "demo:escape") {
            u(false);
          }
        };
        document.addEventListener("keydown", n);
        window.addEventListener("message", l);
        return () => {
          document.removeEventListener("keydown", n);
          window.removeEventListener("message", l);
          for (let e of a) {
            e.inert = false;
          }
          e.removeAttribute("popover");
          p();
        };
      }, [d]);
      let h = (0, n.useCallback)(() => {
        let t = r.current;
        if (e && t) {
          t.contentWindow?.postMessage({
            type: "demo:fullscreen",
            active: m
          }, new URL(t.src).origin);
        }
      }, [e, m]);
      (0, n.useEffect)(h, [h]);
      let g = async () => {
        let e = t.current;
        if (e) {
          if (d) {
            u(false);
          } else if (document.fullscreenElement === e) {
            await document.exitFullscreen().catch(() => {});
          } else {
            a.current = document.activeElement === r.current ? r.current : i.current;
            if (document.fullscreenEnabled !== false && e.requestFullscreen) {
              try {
                await e.requestFullscreen();
                return;
              } catch {}
            }
            if (e.isConnected && typeof e.showPopover == "function") {
              u(true);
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
        expanded: d,
        toggle: g,
        notifyDemo: h
      };
    }(A);
    let [T, R] = (0, n.useState)(null);
    let {
      aspectRatio: D,
      height: P,
      maxHeight: B,
      minHeight: q,
      ...K
    } = y ?? {};
    let z = (0, c.f)();
    let F = (0, d.J)(z.locale);
    let H = (0, m.R)(F);
    let $ = b ?? (g ? h[g] : undefined);
    if (H.renderNode) {
      H.renderNode[i.INLINES.HYPERLINK] = (e, r) => <s.default href={e.data.uri} external={true} className="underline">{r}</s.default>;
    }
    (0, n.useEffect)(() => {
      let e;
      if (!E || !$) {
        return;
      }
      try {
        e = new URL($).origin;
      } catch {
        return;
      }
      let t = t => {
        if (t.origin !== e || t.source !== S.current?.contentWindow) {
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
    }, [S, E, $]);
    if (!g && !b) {
      return null;
    }
    let U = T && T.src === $ ? T.height : null;
    let G = M ? z.formatMessage({
      id: "vY5ulr",
      defaultMessage: [{
        type: 0,
        value: "Exit interactive fullscreen"
      }]
    }) : z.formatMessage({
      id: "6GoKby",
      defaultMessage: [{
        type: 0,
        value: "Enter interactive fullscreen"
      }]
    });
    return <div className={(0, a.q)("@container w-full min-w-0", {
      [(0, a.q)(u.d, u.D)]: !w
    }, e)}><div className={(0, a.q)("w-full min-w-0", u.A, {
        "col-span-full": !w,
        [u.r]: !x && !w
      })}>{(0, p.f)($) && <div className={(0, a.q)("relative mb-2 block aspect-9/16 w-full overflow-hidden border-none bg-background @md:aspect-16/9", "group-[&]/feature-card:last:mb-0", {
          "min-h-[400px]": !q,
          "transition-[height] duration-medium ease-curve-d motion-reduce:transition-none": E
        })} style={{
          aspectRatio: D,
          height: U ? `${U}px` : P,
          maxHeight: B,
          minHeight: q
        }}><div ref={j} role={I ? "dialog" : undefined} aria-modal={I || undefined} aria-label={I ? v ?? G : undefined} className={(0, a.q)("absolute inset-0 bg-background", I && "fixed! m-0 h-dvh max-h-none w-full max-w-none border-0 p-0")}><iframe ref={S} src={$} title={v} className="absolute inset-0 size-full border-none" style={{
              ...K,
              aspectRatio: "unset"
            }} loading="lazy" onLoad={O} allow={A ? "fullscreen" : undefined} allowFullScreen={A} />{(L === "light" || L === "dark") && <o.U overlay={true} color={L} />}{A && k && <l.default ref={C} ariaLabel={G} icon={M ? "chevron-down-left-chevron-up-right-sm-collapse" : "arrow-up-right-arrow-down-left-md-expand"} iconClassName="size-4" size={32} variantClassName="bg-white-100 text-black-100! hover:bg-white-80 focus:bg-white-80 focus:outline-white-44" className="absolute inset-e-3 top-3 z-1 shadow-sm" onMouseDownCapture={e => e.preventDefault()} onClick={() => void _()} />}</div></div>}{N?.[0]?.richText && <div className="text-caption">{(0, r.documentToReactComponents)(N[0].richText, H)}</div>}</div></div>;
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
  var a = e.i(95379);
  var n = e.i(138914);
  var l = e.i(195816);
  var s = e.i(330941);
  var o = e.i(187131);
  var c = e.i(49585);
  var d = e.i(517172);
  var u = e.i(347706);
  var m = e.i(385814);
  var p = e.i(396320);
  let _Component22 = (0, i.default)(async () => {
    await e.A(377136);
    return e.A(54115);
  }, {
    loadableGenerated: {
      modules: [183832]
    },
    ssr: false
  });
  function _Component23({
    data: e,
    media: i,
    posterImage: g,
    pdfUrl: v
  }) {
    let b = (0, d.f)();
    let y = i?.[0];
    let x = (0, n.useContext)(s.b)?.staged ?? false;
    let [w, A] = (0, n.useState)("waiting");
    let [E, L] = (0, n.useState)(false);
    let N = (0, n.useCallback)(() => A("ready"), []);
    let [j, S] = (0, n.useState)();
    let [C, k] = (0, n.useState)(e?.defaultThumbnailsOpen ?? false);
    let M = !!v && C && e?.showThumbnails !== false;
    let I = typeof IntersectionObserver !== "undefined";
    let _ = !!v && !x && w === "waiting";
    let [O, T] = (0, c.f)({
      enabled: _ && I,
      rootMargin: "800px 0px"
    });
    (0, n.useEffect)(() => {
      if (_ && (O || !I)) {
        A("loading");
      }
    }, [_, O, I]);
    let R = !!v && w !== "ready";
    let D = (({
      data: e,
      media: t
    }) => (0, m.s)(e?.aspectRatio) ?? (0, m.s)(t?.[0]?.ratio))({
      data: e,
      media: i
    }) ?? (g?.width && g.height ? g.width / g.height : undefined);
    let P = y?.altText || y?.asset?.title || y?.posterImage?.description || y?.asset?.file?.fileName || "PDF";
    return <div className={u.d}><div className={u.D}><figure ref={T} className={(0, r.q)(e?.fillContainer ? "col-span-full" : u.r, "font-sans")}><div aria-label={P} aria-roledescription={b.formatMessage({
            id: "w40TF9",
            defaultMessage: [{
              type: 0,
              value: "carousel"
            }]
          })} role="region" tabIndex={R ? 0 : undefined} aria-busy={R} className={(0, r.q)("relative flex min-h-60 w-full flex-col overflow-hidden rounded-sm bg-tertiary-100 focus-visible:outline", {
            "md:min-h-0": e?.fillContainer,
            "md:aspect-(--deck-ratio) md:min-h-40": !e?.fillContainer
          })} style={{
            "--deck-ratio": D ?? j ?? "16/9"
          }}><div className={(0, r.q)("relative grid aspect-(--deck-ratio) grow place-items-center", {
              "md:aspect-auto": !e?.fillContainer,
              "md:border-s-132 md:border-transparent": M
            })}>{!v && <p.f unavailable={true} />}{R && g && !E && <a.default src={g.src} alt={P} fill={true} className={(0, r.q)("object-contain", {
                "p-3 md:p-5": !e?.fillContainer
              })} loading="eager" unoptimized={true} onError={() => L(true)} />}</div><div className={(0, r.q)("h-12 shrink-0 border-t border-primary-12 md:h-14", {
              "max-md:mt-40": M
            })}>{R && <p.f />}</div>{v && (w === "ready" || w === "loading" && !x) && <div className={(0, r.q)("absolute inset-0", {
              invisible: R
            })} inert={R || undefined}><_Component22 data={e} pdfUrl={v} isRailOpen={C} onRailOpenChange={k} onInitialPageSettled={N} onPageAspectRatio={D ? undefined : S} /></div>}</div>{y?.caption && <figcaption className="mx-auto mt-3 max-w-[80ch] text-center text-caption text-primary-100"><o.f fillContainer={true} text={y.caption} className={(0, r.q)(l.f, "text-pretty")} /></figcaption>}</figure></div></div>;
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
      let a = (0, m.D)((0, m.P)(i.url));
      if (a) {
        return {
          src: a,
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
    return <_Component23 {...e} posterImage={r} pdfUrl={i} key={JSON.stringify([r?.src, i, e.data?.initialSlide])} />;
  }], 812868);
}, 366040, e => {
  "use strict";

  var t = e.i(792082);
  var r = e.i(138914);
  var i = e.i(22074);
  var a = e.i(215453);
  var n = e.i(35527);
  var l = e.i(64060);
  var s = e.i(332346);
  var o = e.i(49585);
  var c = e.i(517172);
  var d = e.i(471927);
  var u = e.i(687399);
  let m = {
    src: e.i(712537).default,
    width: 1024,
    height: 1024,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/webp;base64,UklGRmgBAABXRUJQVlA4TFwBAAAvB8ABEM1VICICHghADgIAAIBfJQtUoIlUACABUAAABAAAAAAAAAAAAAAAEiQAAggAFJSGhAzDiOkCAAA8EIAcBAAAgPP/ZwOaFyhREAYAgAgAEgEBAAAAAAAAAAAACIBAEAULEAQAISJA4NJ7IAA5CAAAAOd/+2GONhUgglhCBAAAAAAAAAAAAAAAAAAAAAAAAAAABDAAEuUnwmweCGwOKgAAwPl/9zR6mAgBAAAAAQAAAABkAAAQIYhBAAGAAAAAAAAAIAAABAQRt/qTUTORqTVVqor8/dkI39isZfWTiIAo1Lr2rOvyahL+20jL36SEBKCtU8jiHOO79XyZ8xm2UaHrGADK5Ak+avSOcZi2Iy1TnPLep6oL4LNGRHi18nH40wMLX0k6OLCfvb9WLvL3xpxdQnB2P7cbNWCel3I8/r4MD/UOOfhltYxTs4D7CurH3Yc9+maKpGSkKD8="
  };
  function p() {
    let e = document.createElement("canvas");
    e.width = e.height = 1;
    e.style.backgroundImage = `url("${m.src}")`;
    e.style.backgroundSize = "contain";
    e.style.backgroundRepeat = "no-repeat";
    return (0, d.f)(e, () => {}, u.L);
  }
  var f = e.i(347706);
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
    constructor(e, t, r, i, a, n, l) {
      this.host = e;
      this.artwork = t;
      this.createFallback = r;
      this.globeScale = i;
      this.fps = a;
      this.onAnimationChange = n;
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
      this.collisionTarget.className = `pointer-events-none absolute ${f.A}`;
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
        halfSize: a
      } = this.layout;
      let n = a * t;
      for (let e of [this.collisionTarget, this.interaction]) {
        if (e) {
          Object.assign(e.style, {
            left: `${r - n}px`,
            top: `${i - n}px`,
            width: `${n * 2}px`,
            height: `${n * 2}px`
          });
        }
      }
      let l = Math.max(1, this.height);
      let s = Math.min(64, Math.max(0, i - n - 8));
      let o = Math.max(l - 64, Math.min(l, i + n + 8));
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
  function _Component24({
    children: i,
    flushArticleTop: d,
    globeScale: u,
    intro: m
  }) {
    let f = (0, c.f)();
    let h = (0, a.h)();
    let {
      profile: y,
      status: x
    } = (0, a.v)();
    let w = y !== null || x === "error";
    let A = y && h.canUseWebGL() ? h.getShaderQualityLevel() : +(x === "error");
    let E = h.getDpr()[1];
    let L = h.getAntialias();
    let N = (0, r.useRef)(null);
    let j = (0, r.useRef)(null);
    let S = (0, r.useRef)(null);
    let [C, k] = (0, o.f)({});
    let [M, I] = (0, r.useState)(false);
    let [_, O] = (0, r.useState)(false);
    let [T, R] = (0, r.useState)(false);
    let D = (0, r.useId)();
    let {
      reducedMotion: P,
      documentVisible: B
    } = (0, s.f)();
    (0, r.useEffect)(() => {
      if (C && B) {
        I(true);
      }
    }, [C, B]);
    (0, r.useEffect)(() => {
      if (!k.current || !j.current) {
        return;
      }
      let t = new AbortController();
      let r = new g(k.current, j.current, p, u, A === 1 ? 30 : 60, R, S.current ?? undefined);
      N.current = r;
      R(false);
      r.mount();
      if (w && A === 0) {
        r.showFallback();
      }
      if (w && A > 0 && M) {
        e.A(456916).then(({
          createEarthLayer: e
        }) => {
          if (!t.signal.aborted) {
            return e({
              maxSize: A === 1 ? 1536 : A === 2 ? 2048 : 3072,
              maxDpr: E,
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
        N.current = null;
      };
    }, [k, w, A, E, L, u, m, M]);
    (0, r.useEffect)(() => {
      N.current?.setActive(C && B && !_, P);
    }, [C, B, _, P, A, w, M, E, L, u, m]);
    return <l.f hostRef={k} artworkRef={j} sceneId={D} flushArticleTop={d} constrainHeight={true} fadeArtwork={false} background="#000" playbackControl={T && !P ? <n.f className="static!" ariaControls={D} isPlaying={!_} onTogglePlayback={() => O(e => !e)} /> : null}>{i}<div ref={S} hidden={true} role="group" tabIndex={0} aria-label={f.formatMessage(v.interaction)} onKeyDown={e => {
        if (!e.altKey && !e.ctrlKey && !e.metaKey) {
          if (e.key === "Home" && !P) {
            O(false);
          }
          if (e.key === " " && !P) {
            e.preventDefault();
            O(e => !e);
          }
        }
      }} className="absolute z-20 cursor-grab touch-pan-y rounded-full outline-none active:cursor-grabbing" /></l.f>;
  }
  e.s(["default", 0, function (e) {
    return <a.g><_Component24 {...e} /></a.g>;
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
    let [i, a] = (0, r.f)({
      enabled: e
    });
    return {
      visibilityRef: a,
      isVisible: (0, t.J)() && (!e || i)
    };
  }]);
}, 855384, e => {
  "use strict";

  var t = e.i(138914);
  var r = e.i(299180);
  e.i(724377);
  var i = e.i(138231);
  let a = ({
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
      hashedExperimentAssignments: n,
      enableExposureLogging: l,
      exposedExperimentHashes: s,
      setExperimentExposed: o
    } = (0, r.f)();
    let c = n[e];
    let d = (0, t.useCallback)(() => {
      if (l) {
        a({
          hashedExperimentName: e,
          variant: c ?? 0
        });
      }
    }, [l, e, c]);
    (0, t.useEffect)(() => {
      if (!i && !!l && !s.includes(e)) {
        o(e);
        a({
          hashedExperimentName: e,
          variant: c ?? 0
        });
      }
    }, [i, l, e, s, o, c]);
    return {
      variant: c,
      expose: d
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
    let a = new Map(e.map(e => [e.id, e]));
    let n = new Map();
    let l = new Set();
    let s = {};
    let o = e => r(e, (e, t) => c(e) && s[e]?.has(t) === true);
    let c = e => {
      if (n.has(e)) {
        return n.get(e) === true;
      }
      if (l.has(e)) {
        throw Error("Cyclic form visibility");
      }
      l.add(e);
      let r = a.get(e);
      let c = t.visibility[e];
      let d = !!r && (!c || o(c));
      n.set(e, d);
      l.delete(e);
      if (d && r) {
        let t = Object.hasOwn(i, e) ? i[e] : undefined;
        if (!t && r.__typename === "formFieldDropdown") {
          t = new Set([r.options?.[0]?.value ?? ""]);
        }
        if (t && r.options) {
          let i = new Set(r.options.filter(e => !e.isDisabled).map(e => e.value));
          s[e] = new Set([...t].filter(e => i.has(e)));
        }
      }
      return d;
    };
    return {
      visibleFields: e.filter(e => c(e.id)),
      hideSubmit: t.preventSubmission.some(o)
    };
  }
  function a(e) {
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
  e.s(["f", 0, a], 817125);
  e.s(["f", 0, function (e, r) {
    let [n, l] = (0, t.useState)(null);
    let s = n ?? {};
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
    let d = new Set(o.flatMap(e => "__typename" in e && "fieldGroupIndex" in e ? [e.fieldGroupIndex] : []));
    let u = (0, t.useCallback)(() => l({}), []);
    return {
      conditionalFields: {
        pendingFields: n === null && r ? function (e, t) {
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
          let n = [];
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
            let s = r.__typename === "formFieldTextArea" ? "textarea" : a(r).type;
            n.push({
              name: e,
              renderKey: l,
              type: s,
              hidden: true
            });
          }
          return n;
        }(e, new Set(o.map(e => e.id))) : [],
        selections: n,
        setSelections: l
      },
      visibleFields: o.filter(e => !("type" in e) || e.type !== "interlude" || e.fieldGroupIndex === undefined || d.has(e.fieldGroupIndex)),
      hasAnswer: (e, t) => o.some(r => "name" in r && r.name === e && s[r.id]?.has(t)),
      hideSubmit: c,
      resetConditionalFields: u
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
    let [a, n] = (0, r.useState)({});
    let l = (0, r.useCallback)(r => r.flatMap((r, l) => {
      if (r.__typename !== "formFieldGroup") {
        return r;
      }
      let s = Math.min(a[l] ?? 1, r.fields.length);
      let o = r.fields.slice(0, s).map(e => ({
        ...e,
        fieldGroupIndex: l
      }));
      if (s >= r.fields.length) {
        return o;
      }
      let c = r.fields[s];
      let d = "name" in c ? c.name : undefined;
      if (o.length === 0) {
        return o;
      } else {
        return [...o, {
          type: "interlude",
          fieldGroupIndex: l,
          className: "col-span-2 w-fit",
          children: <i.default variant="primary-button" onClick={() => {
            n(e => ({
              ...e,
              [l]: Math.min((e[l] ?? 1) + 1, r.fields.length)
            }));
            setTimeout(() => {
              if (!d) {
                return;
              }
              let t = e.current?.elements.namedItem(d);
              if (t instanceof HTMLElement) {
                t.focus();
              }
            });
          }} type="button">{r.buttonLabel}</i.default>
        }];
      }
    }), [e, a]);
    return {
      resetFormFieldGroups: (0, r.useCallback)(() => n({}), []),
      updateFormFieldsWithGroups: l
    };
  }]);
}, 332346, e => {
  "use strict";

  let t;
  var r = e.i(138914);
  e.s(["f", 0, function (e = true) {
    let [i, a] = (0, r.useState)(false);
    let [n, l] = (0, r.useState)(false);
    (0, r.useEffect)(() => {
      if (e) {
        let e;
        let r;
        let i;
        let n;
        let s;
        let o;
        return (t ??= (e = new Set(), r = typeof window.requestAnimationFrame == "function" && typeof window.cancelAnimationFrame == "function", i = {
          reducedMotion: true,
          documentVisible: document.visibilityState === "visible"
        }, n = t => {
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
            let a = window.matchMedia("(prefers-reduced-motion: no-preference)");
            let n = () => e(i.matches || !a.matches);
            if (typeof i.addEventListener == "function" && typeof i.removeEventListener == "function") {
              t = () => i.removeEventListener("change", n);
              i.addEventListener("change", n);
            } else {
              if (typeof i.addListener != "function" || typeof i.removeListener != "function") {
                e(true);
                return r;
              }
              t = () => i.removeListener(n);
              i.addListener(n);
            }
            n();
          } catch {
            r();
            e(true);
          }
          return r;
        }(e => n({
          ...i,
          reducedMotion: !r || e
        })), o = () => n({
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
          a(e.reducedMotion);
          l(e.documentVisible);
        });
      }
    }, [e]);
    return {
      motionPaused: i,
      reducedMotion: i,
      documentVisible: n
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
      let a = e => {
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
      window.addEventListener("keydown", a, {
        passive: false
      });
      return () => {
        window.removeEventListener("wheel", i);
        window.removeEventListener("touchmove", i);
        window.removeEventListener("keydown", a);
      };
    }, [e, r]);
  }]);
}, 536081, e => {
  "use strict";

  let t;
  var r = e.i(463675);
  var i = e.i(309989);
  var a = e.i(138914);
  var n = e.i(595364);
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
    })((0, n.U)());
    let [r] = (0, a.useState)(s);
    (0, a.useEffect)(() => {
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
  var a = e.i(555771);
  var n = e.i(7284);
  var l = e.i(453214);
  var s = e.i(385814);
  var o = e.i(895933);
  var c = e.i(157997);
  var d = e.i(817125);
  function u(e, r, i = false) {
    let a = (0, s.D)(e.data.uri);
    if (a) {
      return <l.default href={a} external={i || undefined} className="border-b border-primary-44 hover:opacity-70">{r}</l.default>;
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
        [a.INLINES.HYPERLINK]: (e, t) => u(e, t)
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
        [a.BLOCKS.HEADING_1]: (r, i) => <h1 className={(0, n.q)("text-h1", e)}>{i}</h1>,
        [a.BLOCKS.HEADING_2]: (r, i) => <h2 className={(0, n.q)("text-h2", e)}>{i}</h2>,
        [a.BLOCKS.HEADING_3]: (r, i) => <h3 className={(0, n.q)("text-h3", e)}>{i}</h3>,
        [a.BLOCKS.HEADING_4]: (e, i) => <h4 className={(0, n.q)("text-h4", r)}>{i}</h4>,
        [a.BLOCKS.HEADING_5]: (e, i) => <h5 className={(0, n.q)("text-h5", r)}>{i}</h5>,
        [a.BLOCKS.HEADING_6]: (e, r) => <p className="text-p1">{r}</p>,
        [a.BLOCKS.PARAGRAPH]: (e, r) => <p className="text-p2 not-first:mt-2">{r}</p>,
        [a.BLOCKS.UL_LIST]: (e, r) => <ul className="ms-4 list-disc text-p2">{r}</ul>,
        [a.BLOCKS.OL_LIST]: (e, r) => <ol className="ms-4 list-decimal text-p2">{r}</ol>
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
        [a.BLOCKS.PARAGRAPH]: (e, r) => <t.Fragment>{r}</t.Fragment>
      }
    };
    let p = {
      ...c,
      renderNode: {
        ...c.renderNode,
        [a.INLINES.HYPERLINK]: (e, t) => u(e, t, true)
      }
    };
    let f = e => typeof e == "string" ? e : (0, r.documentToPlainTextString)(e);
    let h = (e, t = false) => {
      if (typeof e == "string" || !e) {
        return;
      }
      let r = e;
      if (t && f(e).endsWith("*")) {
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
      label: e.label === undefined ? undefined : f(e.label),
      ...(typeof e.label != "string" ? {
        labelContent: h(e.label, true)
      } : {}),
      subLabel: e.subLabel ? f(e.subLabel) : undefined,
      ...(e.subLabel && typeof e.subLabel != "string" ? {
        subLabelContent: h(e.subLabel)
      } : {}),
      helpText: e.helpText ? (0, i.documentToReactComponents)(e.helpText, o) : undefined,
      required: e.required,
      className: (0, n.q)("col-span-2", "width" in e && e.width === "half-width" && s)
    };
    switch (e.__typename) {
      case "formFieldText":
        return {
          ...g,
          ...(0, d.f)(e)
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
            label: f(e.label),
            ...(typeof e.label != "string" ? {
              labelContent: (0, i.documentToReactComponents)(e.label, p)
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
            label: f(e.label),
            ...(typeof e.label != "string" ? {
              labelContent: (0, i.documentToReactComponents)(e.label, p)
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
    let a = i.protocol.toLowerCase();
    let n = i.hostname.toLowerCase().replace(/\.+$/, "");
    let l = `${a}//${n}${i.port ? `:${i.port}` : ""}`;
    return t.includes(l) || r.test(l);
  }]);
}, 388997, (e, t, r) => {
  "use strict";

  var i;
  var a;
  var n;
  var l;
  var s;
  var o;
  var c;
  var d;
  var u;
  var m;
  var p;
  var f;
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
  var b = {};
  Object.defineProperty(b, "__esModule", {
    value: true
  });
  b.INLINES = undefined;
  (a = p || (b.INLINES = p = {})).ASSET_HYPERLINK = "asset-hyperlink";
  a.EMBEDDED_ENTRY = "embedded-entry-inline";
  a.EMBEDDED_RESOURCE = "embedded-resource-inline";
  a.ENTRY_HYPERLINK = "entry-hyperlink";
  a.HYPERLINK = "hyperlink";
  a.RESOURCE_HYPERLINK = "resource-hyperlink";
  var y = {};
  Object.defineProperty(y, "__esModule", {
    value: true
  });
  y.MARKS = undefined;
  (n = f || (y.MARKS = f = {})).BOLD = "bold";
  n.ITALIC = "italic";
  n.UNDERLINE = "underline";
  n.CODE = "code";
  n.SUPERSCRIPT = "superscript";
  n.SUBSCRIPT = "subscript";
  n.STRIKETHROUGH = "strikethrough";
  var x = {};
  s = h && h.__spreadArray || function (e, t, r) {
    if (r || arguments.length == 2) {
      var i;
      for (var a = 0, n = t.length; a < n; a++) {
        if (!!i || !(a in t)) {
          i ||= Array.prototype.slice.call(t, 0, a);
          i[a] = t[a];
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
  x.V1_NODE_TYPES = [v.BLOCKS.DOCUMENT, v.BLOCKS.PARAGRAPH, v.BLOCKS.HEADING_1, v.BLOCKS.HEADING_2, v.BLOCKS.HEADING_3, v.BLOCKS.HEADING_4, v.BLOCKS.HEADING_5, v.BLOCKS.HEADING_6, v.BLOCKS.OL_LIST, v.BLOCKS.UL_LIST, v.BLOCKS.LIST_ITEM, v.BLOCKS.HR, v.BLOCKS.QUOTE, v.BLOCKS.EMBEDDED_ENTRY, v.BLOCKS.EMBEDDED_ASSET, b.INLINES.HYPERLINK, b.INLINES.ENTRY_HYPERLINK, b.INLINES.ASSET_HYPERLINK, b.INLINES.EMBEDDED_ENTRY, "text"];
  x.V1_MARKS = [y.MARKS.BOLD, y.MARKS.CODE, y.MARKS.ITALIC, y.MARKS.UNDERLINE];
  var w = {};
  Object.defineProperty(w, "__esModule", {
    value: true
  });
  var A = {};
  Object.defineProperty(A, "__esModule", {
    value: true
  });
  var E = {};
  Object.defineProperty(E, "__esModule", {
    value: true
  });
  E.EMPTY_DOCUMENT = undefined;
  E.EMPTY_DOCUMENT = {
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
  function N(e, t) {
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
    return N(b.INLINES, e.nodeType);
  };
  L.isBlock = function (e) {
    return N(v.BLOCKS, e.nodeType);
  };
  L.isText = function (e) {
    return e.nodeType === "text";
  };
  var j = {};
  Object.defineProperty(j, "__esModule", {
    value: true
  });
  j.getSchemaWithNodeType = function (e) {
    try {
      throw Error(`Could not dynamically require "./generated/${e}.json". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.`);
    } catch (t) {
      throw Error(`Schema for nodeType "${e}" was not found.`);
    }
  };
  o = h && h.__createBinding || (Object.create ? function (e, t, r, i = r) {
    var a = Object.getOwnPropertyDescriptor(t, r);
    if (!a || ("get" in a ? !t.__esModule : a.writable || a.configurable)) {
      a = {
        enumerable: true,
        get: function () {
          return t[r];
        }
      };
    }
    Object.defineProperty(e, i, a);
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
  d = h && h.__exportStar || function (e, t) {
    for (var r in e) {
      if (r !== "default" && !Object.prototype.hasOwnProperty.call(t, r)) {
        o(t, e, r);
      }
    }
  };
  u = h && h.__importStar || function (e) {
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
      return b.INLINES;
    }
  });
  Object.defineProperty(g, "MARKS", {
    enumerable: true,
    get: function () {
      return y.MARKS;
    }
  });
  d(x, g);
  d(w, g);
  d(A, g);
  Object.defineProperty(g, "EMPTY_DOCUMENT", {
    enumerable: true,
    get: function () {
      return E.EMPTY_DOCUMENT;
    }
  });
  g.helpers = u(L);
  Object.defineProperty(g, "getSchemaWithNodeType", {
    enumerable: true,
    get: function () {
      return j.getSchemaWithNodeType;
    }
  });
  r.documentToPlainTextString = function e(t, r = " ") {
    if (t && t.content && Array.isArray(t.content)) {
      return t.content.reduce(function (i, a, n) {
        if (g.helpers.isText(a)) {
          l = a.value;
        } else if ((g.helpers.isBlock(a) || g.helpers.isInline(a)) && !(l = e(a, r)).length) {
          return i;
        }
        var l;
        var s = t.content[n + 1];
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
      let a = e[i][t];
      if (a !== null && a > r) {
        r = a;
      }
    }
    return r;
  }
  class i extends t {
    then(e, t) {
      return this.finished.finally(e).then(() => {});
    }
  }
  var a = e.i(926935);
  var n = e.i(964355);
  var l = e.i(753584);
  var s = e.i(350764);
  var o = e.i(931224);
  var c = e.i(430142);
  var d = e.i(219084);
  var u = e.i(998809);
  var m = e.i(470934);
  var p = e.i(633836);
  var f = e.i(725542);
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
  var b = e.i(488133);
  function y(e) {
    return typeof e == "object" && !Array.isArray(e);
  }
  function x(e, t, r, i) {
    if (e == null) {
      return [];
    } else if (typeof e == "string" && y(t)) {
      return (0, b.f)(e, r, i);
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
  var A = e.i(341330);
  function E(e, t) {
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
  function N(e, t) {
    t[e] ||= [];
    return t[e];
  }
  let j = e => typeof e == "number";
  let S = e => e.every(j);
  var C = e.i(659367);
  var k = e.i(323482);
  var M = e.i(900332);
  var I = e.i(170899);
  var _ = e.i(359569);
  var O = e.i(488257);
  var T = e.i(882979);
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
    let r = (0, I.f)(e) && !(0, _.f)(e) ? new O.f(t) : new T.f(t);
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
    let a = [];
    if ((0, s.f)(e) || typeof e == "number" || typeof e == "string" && !y(t)) {
      a.push((0, C.f)(e, y(t) && t.default || t, r && r.default || r));
    } else {
      if (e == null) {
        return a;
      }
      let n = x(e, t, i);
      let l = n.length;
      (0, f.k)(!!l, "No valid elements provided.", "no-valid-elements");
      for (let e = 0; e < l; e++) {
        let i = n[e];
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
        a.push(...(0, M.f)(o, {
          ...t,
          transition: c
        }, {}));
      }
    }
    return a;
  }
  let z = function (e = {}) {
    let {
      scope: t,
      reduceMotion: r,
      skipAnimations: g
    } = e;
    return function (e, b, y) {
      var j;
      let C;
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
        } = b || {};
        if (typeof i == "function") {
          C = i;
        }
        j = {
          ...M,
          ...g
        };
        r = [];
        (function (e, {
          defaultTransition: t = {},
          ...r
        } = {}, i, n) {
          let l = t.duration || 0.3;
          let g = new Map();
          let b = new Map();
          let y = {};
          let j = new Map();
          let C = 0;
          let k = 0;
          let M = 0;
          for (let r = 0; r < e.length; r++) {
            let m = e[r];
            if (typeof m == "string") {
              j.set(m, k);
              continue;
            }
            if (!Array.isArray(m)) {
              j.set(m.name, w(k, m.at, C, j));
              continue;
            }
            let [g, E, O = {}] = m;
            if (O.at !== undefined) {
              k = w(k, O.at, C, j);
            }
            let T = 0;
            let R = (e, r, i, s = 0, m = 0) => {
              var g;
              let b = Array.isArray(g = e) ? g : [g];
              let {
                delay: y = 0,
                times: x = (0, o.f)(b),
                type: w = t.type || "keyframes",
                repeat: E,
                repeatType: L,
                repeatDelay: N = 0,
                ...j
              } = r;
              let {
                ease: C = t.ease || "easeOut",
                duration: I
              } = r;
              let _ = typeof y == "function" ? y(s, m) : y;
              let O = b.length;
              let R = (0, c.f)(w) ? w : n?.[w || "keyframes"];
              if (O <= 2 && R) {
                let e = 100;
                if (O === 2 && S(b)) {
                  e = Math.abs(b[1] - b[0]);
                }
                let r = {
                  ...t,
                  ...j
                };
                if (I !== undefined) {
                  r.duration = (0, p.Z)(I);
                }
                let i = (0, d.f)(r, e, R);
                C = i.ease;
                I = i.duration;
              }
              I ??= l;
              let D = k + _;
              if (x.length === 1 && x[0] === 0) {
                x[1] = 1;
              }
              let P = x.length - b.length;
              if (P > 0) {
                (0, u.f)(x, P);
              }
              if (b.length === 1) {
                b.unshift(null);
              }
              if (E) {
                (0, f.w)(E < 20, `Sequence segments can't repeat ${E} times — ignoring repeat option. Use a value below 20 or apply repeat at the sequence level instead.`);
              }
              if (E && E < 20) {
                let e = I > 0 ? N / I : 0;
                I = I * (E + 1) + N * E;
                let t = [...b];
                let r = [...x];
                let i = [...(C = Array.isArray(C) ? [...C] : [C])];
                let a = L === "reverse" || L === "mirror";
                let n = t;
                let l = i;
                if (a) {
                  n = [...t].reverse();
                  if (L === "reverse") {
                    l = [...i].reverse().map(e => typeof e == "function" ? (0, h.f)(e) : e);
                  }
                }
                for (let s = 0; s < E; s++) {
                  let o = a && s % 2 == 0;
                  let c = o ? n : t;
                  let d = o ? l : i;
                  let u = (s + 1) * (1 + e);
                  if (e > 0) {
                    b.push(b[b.length - 1]);
                    x.push(u);
                    C.push("linear");
                  }
                  b.push(...c);
                  for (let e = 0; e < c.length; e++) {
                    x.push(r[e] + u);
                    C.push(e === 0 ? "linear" : v(d, e - 1));
                  }
                }
                (function (e, t, r = 0) {
                  let i = t + 1 + t * r;
                  for (let t = 0; t < e.length; t++) {
                    e[t] = e[t] / i;
                  }
                })(x, E, e);
              }
              let B = D + I;
              (function (e, t, r, i, n, l) {
                for (let t = 0; t < e.length; t++) {
                  let r = e[t];
                  if (r.at > n && r.at < l) {
                    (0, a.i)(e, r);
                    t--;
                  }
                }
                for (let a = 0; a < t.length; a++) {
                  e.push({
                    value: t[a],
                    at: (0, A.f)(n, l, i[a]),
                    easing: v(r, a)
                  });
                }
              })(i, b, C, x, D, B);
              T = Math.max(_ + I, T);
              M = Math.max(B, M);
            };
            if ((0, s.f)(g)) {
              R(E, O, N("default", L(g, b)));
            } else {
              let e = x(g, E, i, y);
              let t = e.length;
              for (let r = 0; r < t; r++) {
                let i = L(e[r], b);
                for (let e in E) {
                  var I;
                  var _;
                  R(E[e], (I = O, _ = e, I && I[_] ? {
                    ...I,
                    ...I[_]
                  } : {
                    ...I
                  }), N(e, i), r, t);
                }
              }
            }
            C = k;
            k += T;
          }
          b.forEach((e, i) => {
            for (let a in e) {
              let n = e[a];
              n.sort(E);
              let l = [];
              let s = [];
              let o = [];
              for (let e = 0; e < n.length; e++) {
                let {
                  at: t,
                  value: r,
                  easing: i
                } = n[e];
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
              c.keyframes[a] = l;
              let {
                type: d,
                ...u
              } = t;
              c.transition[a] = {
                ...u,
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
            let r = (0, n.o)(0);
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
        }), j, t, {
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
        } = y || {};
        if (typeof r == "function") {
          C = r;
        }
        k = K(e, b, {
          ...M,
          ...i
        }, t);
      }
      let I = new i(k);
      if (C) {
        I.finished.then(C);
      }
      if (t) {
        t.animations.push(I);
        I.finished.then(() => {
          (0, a.i)(t.animations, I);
        });
      }
      return I;
    };
  }();
  e.s(["f", 0, z], 958361);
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
  e.s(["f", 0, function (e, a) {
    let n = (0, i.f)(a());
    let l = () => n.set(a());
    l();
    (0, r.f)(() => {
      let r = () => t.y.preRender(l, false, true);
      let i = e.map(e => e.on("change", r));
      return () => {
        i.forEach(e => e());
        (0, t.Y)(l);
      };
    });
    return n;
  }]);
}, 997043, e => {
  "use strict";

  var t = e.i(964355);
  var r = e.i(138914);
  var i = e.i(77994);
  var a = e.i(460590);
  e.s(["f", 0, function (e) {
    let n = (0, a.f)(() => (0, t.o)(e));
    let {
      isStatic: l
    } = (0, r.useContext)(i.f);
    if (l) {
      let [, t] = (0, r.useState)(e);
      (0, r.useEffect)(() => n.on("change", t), []);
    }
    return n;
  }]);
}, 561125, e => {
  "use strict";

  var t = e.i(562667);
  var r = e.i(460590);
  var i = e.i(512914);
  var a = e.i(964355);
  function n(e, t) {
    let a = (0, r.f)(() => []);
    return (0, i.f)(e, () => {
      a.length = 0;
      let r = e.length;
      for (let t = 0; t < r; t++) {
        a[t] = e[t].get();
      }
      return t(a);
    });
  }
  e.s(["f", 0, function e(l, s, o, c) {
    if (typeof l == "function") {
      let e;
      a.I.current = [];
      l();
      e = (0, i.f)(a.I.current, l);
      a.I.current = undefined;
      return e;
    }
    if (o !== undefined && !Array.isArray(o) && typeof s != "function") {
      var d = l;
      var u = s;
      var m = o;
      var p = c;
      let t = (0, r.f)(() => Object.keys(m));
      let i = (0, r.f)(() => ({}));
      for (let r of t) {
        i[r] = e(d, u, m[r], p);
      }
      return i;
    }
    let f = typeof s == "function" ? s : function (...e) {
      let r = !Array.isArray(e[0]);
      let i = r ? 0 : -1;
      let a = e[0 + i];
      let n = e[1 + i];
      let l = e[2 + i];
      let s = e[3 + i];
      let o = (0, t.f)(n, l, s);
      if (r) {
        return o(a);
      } else {
        return o;
      }
    }(s, o, c);
    let h = Array.isArray(l) ? n(l, f) : n([l], ([e]) => f(e));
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
}, 757449, e => {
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
      d: "M7.317 2.297c.397-.324.97-.324 1.367 0l.082.074 4.43 4.432a.75.75 0 0 1-1.06 1.06L8.751 4.477v8.856a.75.75 0 0 1-1.5 0V4.475L3.864 7.863a.75.75 0 0 1-1.06-1.06l4.43-4.432z",
      style: {
        fillOpacity: 1
      }
    }));
  }]);
}, 839559, e => {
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
      d: "M13.334 8.75H2.667a.75.75 0 0 1 0-1.5h10.667a.75.75 0 0 1 0 1.5",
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
}, 316260, e => {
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
      d: "M8 1.917a.75.75 0 0 1 .75.75V7.25h4.584a.75.75 0 0 1 0 1.5H8.75v4.584a.75.75 0 0 1-1.5 0V8.75H2.667a.75.75 0 0 1 0-1.5H7.25V2.667a.75.75 0 0 1 .75-.75",
      style: {
        fillOpacity: 1
      }
    }));
  }]);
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