(globalThis.TURBOPACK ||= []).push([typeof document == "object" ? document.currentScript : undefined, 669848, 71358, e => {
  "use strict";

  let a;
  var t = e.i(503144);
  var n = e.i(400451);
  e.i(724377);
  var d = e.i(138231);
  var i = e.i(72046);
  var r = e.i(641600);
  var s = e.i(778359);
  var _ = e.i(707157);
  let o = false;
  let c = e => {
    if (!o) {
      a = (0, _.R)(r.f.getCookie(s.f.Locale, {
        forceRefresh: true
      }));
      o = true;
    }
    let t = {
      page: (0, i.a)(),
      locale: a
    };
    if (e) {
      a = e;
    }
    return t;
  };
  let u = (e, a, t) => ({
    ...e,
    ...(e.segment && {
      segment: (e => {
        if (e?.kind === "track") {
          let a = {
            ...e.properties
          };
          if ("metadata" in a && a.metadata) {
            a.metadata = {
              ...a.metadata
            };
          }
          return {
            ...e,
            properties: a
          };
        }
        if (e?.kind === "page") {
          return {
            ...e,
            properties: {
              ...e.properties,
              metadata: {
                ...e.properties.metadata
              }
            }
          };
        } else {
          return e;
        }
      })(e.segment)
    }),
    statsig: {
      ...e.statsig,
      metadata: e.statsig.metadata && {
        ...e.statsig.metadata
      }
    },
    type: "analytics.event",
    timestamp: a,
    context: t
  });
  let l = (e, a = Date.now()) => {
    (0, d.r)(u(e, a, c(e.nextLocale)));
  };
  e.s(["c", 0, () => {
    let e = Date.now();
    let a = c();
    let t = (0, d.z)(a.page.path);
    return n => {
      t(u(n, e, a));
    };
  }, "J", 0, l], 71358);
  var y = e.i(884543);
  var m = e.i(560092);
  var w = e.i(385814);
  var g = e.i(485638);
  let p = false;
  let v = (e, a, t, n, d) => ({
    segment: {
      kind: "track",
      eventName: e.segmentEventName,
      properties: a
    },
    statsig: {
      eventName: e.statsigEventName,
      value: t,
      metadata: n
    },
    ...(d && {
      dotcom: d
    })
  });
  let S = (...e) => l(v(...e));
  e.s(["f", 0, {
    logCancellationOtpStepViewed: e => {
      S(y.l.CancellationOtpStepViewed, e, e.identifier, e.metadata);
    },
    logCancellationOtpSendAccepted: e => {
      S(y.l.CancellationOtpSendAccepted, e, e.identifier, e.metadata);
    },
    logCancellationOtpSendFailed: e => {
      S(y.l.CancellationOtpSendFailed, e, e.identifier, e.metadata);
    },
    logCancellationOtpVerificationSucceeded: e => {
      S(y.l.CancellationOtpVerificationSucceeded, e, e.identifier, e.metadata);
    },
    logCancellationOtpVerificationFailed: e => {
      S(y.l.CancellationOtpVerificationFailed, e, e.identifier, e.metadata);
    },
    logCancellationOtpCodeExpired: e => {
      S(y.l.CancellationOtpCodeExpired, e, e.identifier, e.metadata);
    },
    logAppealAccountVerification: ({
      outcome: e,
      attemptId: a,
      purpose: t
    }) => {
      S(y.l.AppealAccountVerification, {
        outcome: e,
        attemptId: a,
        purpose: t
      }, e, {
        attemptId: a,
        purpose: t
      });
    },
    logReadAloud: (e, a, t) => {
      let {
        variant: n,
        locale: d,
        canonicalPath: i,
        sessionId: r,
        measurementVersion: s,
        audioDurationSeconds: _,
        checkpoint: o,
        sequence: c,
        coveredSeconds: u
      } = t;
      l({
        statsig: {
          eventName: `dotcom_read_aloud_${e}`,
          value: a,
          metadata: {
            variant: n,
            locale: d,
            canonicalPath: i,
            sessionId: r,
            measurementVersion: s,
            audioDurationSeconds: _,
            ...(o === undefined ? {} : {
              checkpoint: o
            }),
            ...(c === undefined ? {} : {
              sequence: c
            }),
            ...(u === undefined ? {} : {
              coveredSeconds: u
            })
          }
        }
      });
    },
    logBuyingAgentEvent: (e, a = {}) => {
      S(y.l.BuyingAgent, {
        action: e,
        metadata: a
      }, e, a);
    },
    logAppEntryReceived: () => {
      if (p) {
        return;
      }
      let e = (0, n.$)();
      if (!e) {
        return;
      }
      p = true;
      let a = (0, n.o)(new URL(window.location.href), document.referrer);
      let d = a.attribution.utm;
      let i = new URL(a.entryUrl);
      let r = n.Y.reduce((e, [a, t]) => {
        let n = i.searchParams.get(a);
        if (n) {
          e[t] = n;
        }
        return e;
      }, {});
      let s = Date.now();
      l({
        segment: {
          kind: "structured",
          eventId: e,
          payload: {
            ...a,
            client: {
              surface: "browser"
            },
            appEntryInstanceId: (0, t.f)(),
            appEntryReceivedTs: s.toString()
          }
        },
        statsig: {
          eventName: y.l.AppEntryReceived.statsigEventName,
          value: (0, g.t)(window.location.pathname).path,
          metadata: {
            entryHost: i.hostname,
            surface: "browser",
            ...(d?.source && {
              utmSource: d.source
            }),
            ...(d?.medium && {
              utmMedium: d.medium
            }),
            ...(d?.campaign && {
              utmCampaign: d.campaign
            }),
            ...(d?.content && {
              utmContent: d.content
            }),
            ...(d?.term && {
              utmTerm: d.term
            }),
            ...(a.attribution.referrerDomain && {
              referrerDomain: a.attribution.referrerDomain
            }),
            ...r
          }
        }
      }, s);
    },
    logAccordionItemToggled: e => {
      S(y.l.AccordionItemToggled, e, e.identifier, e.metadata);
    },
    logAdConverted: (e, a = l) => {
      a(v(y.l.AdConverted, e, e.conversionType, e.metadata));
    },
    logButtonClicked: e => {
      S(y.l.ButtonClicked, e, e.analyticsAction);
    },
    logComponentInteracted: e => {
      S(y.l.ComponentInteracted, e, e.analyticsAction, e.metadata, {
        name: "DotcomComponentInteracted",
        payload: {
          analyticsAction: e.analyticsAction,
          canonicalPath: (0, g.t)(window.location.pathname).path,
          interactionType: e.metadata.interactionType,
          variant: e.metadata.variant
        }
      });
    },
    logComponentVisibilityChanged: e => {
      S(y.l.ComponentVisibilityChanged, e, e.analyticsAction, e.metadata, {
        name: "DotcomComponentVisibilityChanged",
        payload: {
          analyticsAction: e.analyticsAction,
          canonicalPath: (0, g.t)(window.location.pathname).path,
          visible: e.metadata.visible,
          trigger: e.metadata.trigger,
          variant: e.metadata.variant
        }
      });
    },
    logFormSubmitted: e => {
      S(y.l.FormSubmitted, {
        identifier: e.identifier,
        ...e.metadata
      }, e.identifier, e.metadata);
    },
    logFormError: e => {
      S(y.l.FormError, {
        identifier: e.identifier,
        ...e.metadata
      }, e.identifier, e.metadata);
    },
    logFormStarted: e => {
      S(y.l.FormStarted, e, e.analyticsAction, e.metadata);
    },
    logFormProgressed: e => {
      S(y.l.FormProgressed, e, e.analyticsAction, e.metadata);
    },
    logPersonaHandoff: e => {
      S(y.l.PersonaHandoff, {
        identifier: e.identifier,
        ...e.metadata
      }, e.identifier, e.metadata);
    },
    logLinkClicked: e => {
      let a = (0, w.V)(e.metadata.destinationUrl);
      let t = (0, i.w)(e.metadata.destinationUrl);
      let d = (0, w.N)(e.metadata.destinationUrl)?.searchParams.get(m.n);
      let r = {
        destinationUrl: (0, w.E)(e.metadata.destinationUrl),
        ...(d && d === (0, n.$)() && {
          dotcomEntryEventId: d
        }),
        ...(t && {
          canonicalDestination: t
        }),
        ...(a && {
          intent: a
        })
      };
      S(y.l.LinkClicked, {
        analyticsAction: e.analyticsAction,
        ...r
      }, e.analyticsAction, r, {
        name: "DotcomLinkClicked",
        payload: {
          analyticsAction: e.analyticsAction,
          canonicalPath: (0, g.t)(window.location.pathname).path,
          intent: a ?? undefined,
          destinationUrl: (0, i.v)(e.metadata.destinationUrl, document.baseURI)
        }
      });
    },
    logPageViewed: e => {
      let {
        path: a,
        ...t
      } = (0, i.a)();
      l({
        segment: {
          kind: "page",
          properties: e,
          referrer: (0, g.h)(e.metadata.previousPathname)
        },
        statsig: {
          eventName: y.l.PageViewed.statsigEventName,
          value: a,
          metadata: {
            ...t,
            isBusinessIp2: String(e.metadata.isBusinessIp2),
            referrer: (0, g.h)(e.metadata.previousPathname),
            preferred_locale: y.h
          }
        },
        dotcom: {
          name: "DotcomPageViewed",
          payload: {
            canonicalPath: t.canonicalPath,
            pagePath: a,
            isBusinessIp2: e.metadata.isBusinessIp2
          }
        }
      });
    },
    logLocaleChanged: e => {
      l({
        segment: {
          kind: "track",
          eventName: y.l.LocaleChanged.segmentEventName,
          properties: e
        },
        statsig: {
          eventName: y.l.LocaleChanged.statsigEventName,
          value: e.locale
        },
        nextLocale: e.locale
      });
    },
    logLocalizationFeedbackSubmitted: e => {
      S(y.l.LocalizationFeedbackSubmitted, e, e.rating, e.metadata);
    },
    logNavItemClicked: e => {
      S(y.l.NavItemClicked, e, e.identifier, e.metadata);
    },
    logPlaybackProgressed: e => {
      S(y.l.PlaybackProgressed, e, e.analyticsAction, e.metadata, {
        name: "DotcomPlaybackProgressed",
        payload: {
          analyticsAction: e.analyticsAction,
          canonicalPath: (0, g.t)(window.location.pathname).path,
          playbackPercent: e.metadata.percentage,
          playerType: e.metadata.playerType,
          autoplay: e.metadata.autoplay
        }
      });
    },
    logSearchQuerySubmitted: e => {
      S(y.l.SearchQuerySubmitted, e, e.surface, e.metadata);
    },
    logSearchResultClicked: e => {
      S(y.l.SearchResultClicked, e, "advanced-search", e.metadata);
    },
    logSearchResultsGenerated: e => {
      S(y.l.SearchResultsGenerated, e, e.queryIntent, e.metadata);
    },
    logTabChanged: e => {
      S(y.l.TabChanged, e, e.identifier, e.metadata);
    },
    logTagFilterSelected: e => {
      S(y.l.TagFilterSelected, e, e.tag);
    }
  }], 669848);
}, 72046, 697069, 707157, 884543, e => {
  "use strict";

  var a;
  var t = e.i(485638);
  e.s(["a", 0, () => {
    let e = new URL(window.location.href);
    let a = new URLSearchParams(e.hash.slice(1));
    if (a.has("cd-claim") || a.has("baps")) {
      a.delete("cd-claim");
      a.delete("baps");
      e.hash = a.toString();
    }
    let n = window.innerWidth;
    let d = window.innerHeight;
    let i = (() => {
      if (typeof navigator === "undefined") {
        return;
      }
      let e = navigator.userAgent;
      if (/Edg(?:A|iOS)?\//.test(e)) {
        return "Edge";
      } else if (/OPR\//.test(e) || /OPiOS\//.test(e)) {
        return "Opera";
      } else if (/FxiOS\//.test(e) || /Firefox\//.test(e)) {
        return "Firefox";
      } else if (/CriOS\//.test(e) || /Chrome\//.test(e) || /Chromium\//.test(e)) {
        return "Chrome";
      } else if (/Safari\//.test(e)) {
        return "Safari";
      } else {
        return undefined;
      }
    })();
    let r = (() => {
      if (typeof navigator === "undefined") {
        return;
      }
      let e = navigator.platform;
      let a = navigator.userAgent;
      if (/iPhone|iPad|iPod/.test(a) || /Mac/.test(e) && navigator.maxTouchPoints > 1) {
        return "iOS";
      } else if (/Android/.test(a)) {
        return "Android";
      } else if (/Win/.test(e) || /Windows/.test(a)) {
        return "Windows";
      } else if (/Mac/.test(e) || /Mac OS X/.test(a)) {
        return "macOS";
      } else if (/Linux/.test(e) || /Linux/.test(a)) {
        return "Linux";
      } else {
        return undefined;
      }
    })();
    return {
      ...(n !== undefined && {
        viewportWidth: n
      }),
      ...(d !== undefined && {
        viewportHeight: d
      }),
      ...(i && {
        browser: i
      }),
      ...(r && {
        os: r
      }),
      hash: e.hash,
      path: window.location.pathname,
      search: window.location.search,
      canonicalPath: (0, t.t)(window.location.pathname).path,
      url: e.href
    };
  }, "v", 0, (e, a) => {
    try {
      let t = new URL(e, a);
      if (t.protocol === "http:" || t.protocol === "https:") {
        return `${t.origin}${t.pathname}`;
      }
    } catch {}
  }, "w", 0, e => {
    if (e.startsWith("/")) {
      try {
        let a = new URL(e, (0, t.R)());
        a.search = "";
        let {
          path: n
        } = (0, t.t)(`${a.pathname}${a.hash}`);
        return n;
      } catch (e) {}
    }
  }], 72046);
  var n = e.i(859589);
  var d = e.i(824627);
  var i = {
    "written-new": [{
      paradigmLocales: {
        _locales: "en en_GB es es_419 pt_BR pt_PT"
      }
    }, {
      $enUS: {
        _value: "AS+CA+GU+MH+MP+PH+PR+UM+US+VI"
      }
    }, {
      $cnsar: {
        _value: "HK+MO"
      }
    }, {
      $americas: {
        _value: "019"
      }
    }, {
      $maghreb: {
        _value: "MA+DZ+TN+LY+MR+EH"
      }
    }, {
      no: {
        _desired: "nb",
        _distance: "1"
      }
    }, {
      bs: {
        _desired: "hr",
        _distance: "4"
      }
    }, {
      bs: {
        _desired: "sh",
        _distance: "4"
      }
    }, {
      hr: {
        _desired: "sh",
        _distance: "4"
      }
    }, {
      sr: {
        _desired: "sh",
        _distance: "4"
      }
    }, {
      aa: {
        _desired: "ssy",
        _distance: "4"
      }
    }, {
      de: {
        _desired: "gsw",
        _distance: "4",
        _oneway: "true"
      }
    }, {
      de: {
        _desired: "lb",
        _distance: "4",
        _oneway: "true"
      }
    }, {
      no: {
        _desired: "da",
        _distance: "8"
      }
    }, {
      nb: {
        _desired: "da",
        _distance: "8"
      }
    }, {
      ru: {
        _desired: "ab",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ach",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      nl: {
        _desired: "af",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ak",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "am",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      es: {
        _desired: "ay",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "az",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      ur: {
        _desired: "bal",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "be",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "bem",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      hi: {
        _desired: "bh",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "bn",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "bo",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "br",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      es: {
        _desired: "ca",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      fil: {
        _desired: "ceb",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "chr",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "ckb",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "co",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "crs",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      sk: {
        _desired: "cs",
        _distance: "20"
      }
    }, {
      en: {
        _desired: "cy",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ee",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "eo",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      es: {
        _desired: "eu",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      da: {
        _desired: "fo",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      nl: {
        _desired: "fy",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ga",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "gaa",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "gd",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      es: {
        _desired: "gl",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      es: {
        _desired: "gn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      hi: {
        _desired: "gu",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ha",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "haw",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "ht",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "hy",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ia",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ig",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "is",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      id: {
        _desired: "jv",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ka",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "kg",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "kk",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "km",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "kn",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "kri",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      tr: {
        _desired: "ku",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "ky",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      it: {
        _desired: "la",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "lg",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "ln",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "lo",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "loz",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "lua",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      hi: {
        _desired: "mai",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "mfe",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "mg",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "mi",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ml",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "mn",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      hi: {
        _desired: "mr",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      id: {
        _desired: "ms",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "mt",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "my",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ne",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      nb: {
        _desired: "nn",
        _distance: "20"
      }
    }, {
      no: {
        _desired: "nn",
        _distance: "20"
      }
    }, {
      en: {
        _desired: "nso",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ny",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "nyn",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "oc",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "om",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "or",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "pa",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "pcm",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ps",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      es: {
        _desired: "qu",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      de: {
        _desired: "rm",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "rn",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "rw",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      hi: {
        _desired: "sa",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "sd",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "si",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "sn",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "so",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "sq",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "st",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      id: {
        _desired: "su",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "sw",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ta",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "te",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "tg",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ti",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "tk",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "tlh",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "tn",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "to",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "tt",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "tum",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "ug",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "uk",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "ur",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      ru: {
        _desired: "uz",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      fr: {
        _desired: "wo",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "xh",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "yi",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "yo",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "za",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      en: {
        _desired: "zu",
        _distance: "30",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "aao",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "abh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "abv",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "acm",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "acq",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "acw",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "acx",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "acy",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "adf",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "aeb",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "aec",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "afb",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "ajp",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "apc",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "apd",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "arq",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "ars",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "ary",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "arz",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "auz",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "avl",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "ayh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "ayl",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "ayn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "ayp",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "bbz",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "pga",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "shu",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ar: {
        _desired: "ssh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      az: {
        _desired: "azb",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      et: {
        _desired: "vro",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ff: {
        _desired: "ffm",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ff: {
        _desired: "fub",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ff: {
        _desired: "fue",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ff: {
        _desired: "fuf",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ff: {
        _desired: "fuh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ff: {
        _desired: "fui",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ff: {
        _desired: "fuq",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ff: {
        _desired: "fuv",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      gn: {
        _desired: "gnw",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      gn: {
        _desired: "gui",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      gn: {
        _desired: "gun",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      gn: {
        _desired: "nhd",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      iu: {
        _desired: "ikt",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      kln: {
        _desired: "enb",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      kln: {
        _desired: "eyo",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      kln: {
        _desired: "niq",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      kln: {
        _desired: "oki",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      kln: {
        _desired: "pko",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      kln: {
        _desired: "sgc",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      kln: {
        _desired: "tec",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      kln: {
        _desired: "tuy",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      kok: {
        _desired: "gom",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      kpe: {
        _desired: "gkp",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "ida",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "lkb",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "lko",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "lks",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "lri",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "lrm",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "lsm",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "lto",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "lts",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "lwg",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "nle",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "nyd",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      luy: {
        _desired: "rag",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      lv: {
        _desired: "ltg",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "bhr",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "bjq",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "bmm",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "bzc",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "msh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "skg",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "tdx",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "tkg",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "txy",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "xmv",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mg: {
        _desired: "xmw",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      mn: {
        _desired: "mvf",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "bjn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "btj",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "bve",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "bvu",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "coa",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "dup",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "hji",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "id",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "jak",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "jax",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "kvb",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "kvr",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "kxd",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "lce",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "lcf",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "liw",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "max",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "meo",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "mfa",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "mfb",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "min",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "mqg",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "msi",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "mui",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "orn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "ors",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "pel",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "pse",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "tmw",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "urk",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "vkk",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "vkt",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "xmm",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "zlm",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ms: {
        _desired: "zmi",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ne: {
        _desired: "dty",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      om: {
        _desired: "gax",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      om: {
        _desired: "hae",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      om: {
        _desired: "orc",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      or: {
        _desired: "spv",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ps: {
        _desired: "pbt",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      ps: {
        _desired: "pst",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qub",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qud",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "quf",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qug",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "quh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "quk",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qul",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qup",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qur",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qus",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "quw",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qux",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "quy",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qva",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvc",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qve",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvi",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvj",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvl",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvm",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvo",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvp",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvs",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvw",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qvz",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qwa",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qwc",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qwh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qws",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxa",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxc",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxl",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxo",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxp",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxr",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxt",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxu",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      qu: {
        _desired: "qxw",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      sc: {
        _desired: "sdc",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      sc: {
        _desired: "sdn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      sc: {
        _desired: "sro",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      sq: {
        _desired: "aae",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      sq: {
        _desired: "aat",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      sq: {
        _desired: "aln",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      syr: {
        _desired: "aii",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      uz: {
        _desired: "uzs",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      yi: {
        _desired: "yih",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "cdo",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "cjy",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "cpx",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "czh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "czo",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "gan",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "hak",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "hsn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "lzh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "mnp",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "nan",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "wuu",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      zh: {
        _desired: "yue",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "*": {
        _desired: "*",
        _distance: "80"
      }
    }, {
      "en-Latn": {
        _desired: "am-Ethi",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "ru-Cyrl": {
        _desired: "az-Latn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "bn-Beng",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "zh-Hans": {
        _desired: "bo-Tibt",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "ru-Cyrl": {
        _desired: "hy-Armn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "ka-Geor",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "km-Khmr",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "kn-Knda",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "lo-Laoo",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "ml-Mlym",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "my-Mymr",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "ne-Deva",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "or-Orya",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "pa-Guru",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "ps-Arab",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "sd-Arab",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "si-Sinh",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "ta-Taml",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "te-Telu",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "ti-Ethi",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "ru-Cyrl": {
        _desired: "tk-Latn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "ur-Arab",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "ru-Cyrl": {
        _desired: "uz-Latn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "en-Latn": {
        _desired: "yi-Hebr",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "sr-Cyrl": {
        _desired: "sr-Latn",
        _distance: "5"
      }
    }, {
      "zh-Hans": {
        _desired: "za-Latn",
        _distance: "10",
        _oneway: "true"
      }
    }, {
      "zh-Hans": {
        _desired: "zh-Hani",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "zh-Hant": {
        _desired: "zh-Hani",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "ar-Arab": {
        _desired: "ar-Latn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "bn-Beng": {
        _desired: "bn-Latn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "gu-Gujr": {
        _desired: "gu-Latn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "hi-Deva": {
        _desired: "hi-Latn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "kn-Knda": {
        _desired: "kn-Latn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "ml-Mlym": {
        _desired: "ml-Latn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "mr-Deva": {
        _desired: "mr-Latn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "ta-Taml": {
        _desired: "ta-Latn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "te-Telu": {
        _desired: "te-Latn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "zh-Hans": {
        _desired: "zh-Latn",
        _distance: "20",
        _oneway: "true"
      }
    }, {
      "ja-Jpan": {
        _desired: "ja-Latn",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "ja-Jpan": {
        _desired: "ja-Hani",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "ja-Jpan": {
        _desired: "ja-Hira",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "ja-Jpan": {
        _desired: "ja-Kana",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "ja-Jpan": {
        _desired: "ja-Hrkt",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "ja-Hrkt": {
        _desired: "ja-Hira",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "ja-Hrkt": {
        _desired: "ja-Kana",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "ko-Kore": {
        _desired: "ko-Hani",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "ko-Kore": {
        _desired: "ko-Hang",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "ko-Kore": {
        _desired: "ko-Jamo",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "ko-Hang": {
        _desired: "ko-Jamo",
        _distance: "5",
        _oneway: "true"
      }
    }, {
      "*-*": {
        _desired: "*-*",
        _distance: "50"
      }
    }, {
      "ar-*-$maghreb": {
        _desired: "ar-*-$maghreb",
        _distance: "4"
      }
    }, {
      "ar-*-$!maghreb": {
        _desired: "ar-*-$!maghreb",
        _distance: "4"
      }
    }, {
      "ar-*-*": {
        _desired: "ar-*-*",
        _distance: "5"
      }
    }, {
      "en-*-$enUS": {
        _desired: "en-*-$enUS",
        _distance: "4"
      }
    }, {
      "en-*-GB": {
        _desired: "en-*-$!enUS",
        _distance: "3"
      }
    }, {
      "en-*-$!enUS": {
        _desired: "en-*-$!enUS",
        _distance: "4"
      }
    }, {
      "en-*-*": {
        _desired: "en-*-*",
        _distance: "5"
      }
    }, {
      "es-*-$americas": {
        _desired: "es-*-$americas",
        _distance: "4"
      }
    }, {
      "es-*-$!americas": {
        _desired: "es-*-$!americas",
        _distance: "4"
      }
    }, {
      "es-*-*": {
        _desired: "es-*-*",
        _distance: "5"
      }
    }, {
      "pt-*-$americas": {
        _desired: "pt-*-$americas",
        _distance: "4"
      }
    }, {
      "pt-*-$!americas": {
        _desired: "pt-*-$!americas",
        _distance: "4"
      }
    }, {
      "pt-*-*": {
        _desired: "pt-*-*",
        _distance: "5"
      }
    }, {
      "zh-Hant-$cnsar": {
        _desired: "zh-Hant-$cnsar",
        _distance: "4"
      }
    }, {
      "zh-Hant-$!cnsar": {
        _desired: "zh-Hant-$!cnsar",
        _distance: "4"
      }
    }, {
      "zh-Hant-*": {
        _desired: "zh-Hant-*",
        _distance: "5"
      }
    }, {
      "*-*-*": {
        _desired: "*-*-*",
        _distance: "4"
      }
    }]
  };
  var r = {
    "001": ["001", "001-status-grouping", "002", "005", "009", "011", "013", "014", "015", "017", "018", "019", "021", "029", "030", "034", "035", "039", "053", "054", "057", "061", "142", "143", "145", "150", "151", "154", "155", "AC", "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CP", "CQ", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DG", "DJ", "DK", "DM", "DO", "DZ", "EA", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "EU", "EZ", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GU", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU", "IC", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY", "QA", "QO", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TA", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "UN", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VI", "VN", "VU", "WF", "WS", "XK", "YE", "YT", "ZA", "ZM", "ZW"],
    "002": ["002", "002-status-grouping", "011", "014", "015", "017", "018", "202", "AO", "BF", "BI", "BJ", "BW", "CD", "CF", "CG", "CI", "CM", "CV", "DJ", "DZ", "EA", "EG", "EH", "ER", "ET", "GA", "GH", "GM", "GN", "GQ", "GW", "IC", "IO", "KE", "KM", "LR", "LS", "LY", "MA", "MG", "ML", "MR", "MU", "MW", "MZ", "NA", "NE", "NG", "RE", "RW", "SC", "SD", "SH", "SL", "SN", "SO", "SS", "ST", "SZ", "TD", "TF", "TG", "TN", "TZ", "UG", "YT", "ZA", "ZM", "ZW"],
    "003": ["003", "013", "021", "029", "AG", "AI", "AW", "BB", "BL", "BM", "BQ", "BS", "BZ", "CA", "CR", "CU", "CW", "DM", "DO", "GD", "GL", "GP", "GT", "HN", "HT", "JM", "KN", "KY", "LC", "MF", "MQ", "MS", "MX", "NI", "PA", "PM", "PR", "SV", "SX", "TC", "TT", "US", "VC", "VG", "VI"],
    "005": ["005", "AR", "BO", "BR", "BV", "CL", "CO", "EC", "FK", "GF", "GS", "GY", "PE", "PY", "SR", "UY", "VE"],
    "009": ["009", "053", "054", "057", "061", "AC", "AQ", "AS", "AU", "CC", "CK", "CP", "CX", "DG", "FJ", "FM", "GU", "HM", "KI", "MH", "MP", "NC", "NF", "NR", "NU", "NZ", "PF", "PG", "PN", "PW", "QO", "SB", "TA", "TK", "TO", "TV", "UM", "VU", "WF", "WS"],
    "011": ["011", "BF", "BJ", "CI", "CV", "GH", "GM", "GN", "GW", "LR", "ML", "MR", "NE", "NG", "SH", "SL", "SN", "TG"],
    "013": ["013", "BZ", "CR", "GT", "HN", "MX", "NI", "PA", "SV"],
    "014": ["014", "BI", "DJ", "ER", "ET", "IO", "KE", "KM", "MG", "MU", "MW", "MZ", "RE", "RW", "SC", "SO", "SS", "TF", "TZ", "UG", "YT", "ZM", "ZW"],
    "015": ["015", "DZ", "EA", "EG", "EH", "IC", "LY", "MA", "SD", "TN"],
    "017": ["017", "AO", "CD", "CF", "CG", "CM", "GA", "GQ", "ST", "TD"],
    "018": ["018", "BW", "LS", "NA", "SZ", "ZA"],
    "019": ["003", "005", "013", "019", "019-status-grouping", "021", "029", "419", "AG", "AI", "AR", "AW", "BB", "BL", "BM", "BO", "BQ", "BR", "BS", "BV", "BZ", "CA", "CL", "CO", "CR", "CU", "CW", "DM", "DO", "EC", "FK", "GD", "GF", "GL", "GP", "GS", "GT", "GY", "HN", "HT", "JM", "KN", "KY", "LC", "MF", "MQ", "MS", "MX", "NI", "PA", "PE", "PM", "PR", "PY", "SR", "SV", "SX", "TC", "TT", "US", "UY", "VC", "VE", "VG", "VI"],
    "021": ["021", "BM", "CA", "GL", "PM", "US"],
    "029": ["029", "AG", "AI", "AW", "BB", "BL", "BQ", "BS", "CU", "CW", "DM", "DO", "GD", "GP", "HT", "JM", "KN", "KY", "LC", "MF", "MQ", "MS", "PR", "SX", "TC", "TT", "VC", "VG", "VI"],
    "030": ["030", "CN", "HK", "JP", "KP", "KR", "MN", "MO", "TW"],
    "034": ["034", "AF", "BD", "BT", "IN", "IR", "LK", "MV", "NP", "PK"],
    "035": ["035", "BN", "ID", "KH", "LA", "MM", "MY", "PH", "SG", "TH", "TL", "VN"],
    "039": ["039", "AD", "AL", "BA", "ES", "GI", "GR", "HR", "IT", "ME", "MK", "MT", "PT", "RS", "SI", "SM", "VA", "XK"],
    "053": ["053", "AU", "CC", "CX", "HM", "NF", "NZ"],
    "054": ["054", "FJ", "NC", "PG", "SB", "VU"],
    "057": ["057", "FM", "GU", "KI", "MH", "MP", "NR", "PW", "UM"],
    "061": ["061", "AS", "CK", "NU", "PF", "PN", "TK", "TO", "TV", "WF", "WS"],
    142: ["030", "034", "035", "142", "143", "145", "AE", "AF", "AM", "AZ", "BD", "BH", "BN", "BT", "CN", "CY", "GE", "HK", "ID", "IL", "IN", "IQ", "IR", "JO", "JP", "KG", "KH", "KP", "KR", "KW", "KZ", "LA", "LB", "LK", "MM", "MN", "MO", "MV", "MY", "NP", "OM", "PH", "PK", "PS", "QA", "SA", "SG", "SY", "TH", "TJ", "TL", "TM", "TR", "TW", "UZ", "VN", "YE"],
    143: ["143", "KG", "KZ", "TJ", "TM", "UZ"],
    145: ["145", "AE", "AM", "AZ", "BH", "CY", "GE", "IL", "IQ", "JO", "KW", "LB", "OM", "PS", "QA", "SA", "SY", "TR", "YE"],
    150: ["039", "150", "151", "154", "155", "AD", "AL", "AT", "AX", "BA", "BE", "BG", "BY", "CH", "CQ", "CZ", "DE", "DK", "EE", "ES", "FI", "FO", "FR", "GB", "GG", "GI", "GR", "HR", "HU", "IE", "IM", "IS", "IT", "JE", "LI", "LT", "LU", "LV", "MC", "MD", "ME", "MK", "MT", "NL", "NO", "PL", "PT", "RO", "RS", "RU", "SE", "SI", "SJ", "SK", "SM", "UA", "VA", "XK"],
    151: ["151", "BG", "BY", "CZ", "HU", "MD", "PL", "RO", "RU", "SK", "UA"],
    154: ["154", "AX", "CQ", "DK", "EE", "FI", "FO", "GB", "GG", "IE", "IM", "IS", "JE", "LT", "LV", "NO", "SE", "SJ"],
    155: ["155", "AT", "BE", "CH", "DE", "FR", "LI", "LU", "MC", "NL"],
    202: ["011", "014", "017", "018", "202", "AO", "BF", "BI", "BJ", "BW", "CD", "CF", "CG", "CI", "CM", "CV", "DJ", "ER", "ET", "GA", "GH", "GM", "GN", "GQ", "GW", "IO", "KE", "KM", "LR", "LS", "MG", "ML", "MR", "MU", "MW", "MZ", "NA", "NE", "NG", "RE", "RW", "SC", "SH", "SL", "SN", "SO", "SS", "ST", "SZ", "TD", "TF", "TG", "TZ", "UG", "YT", "ZA", "ZM", "ZW"],
    419: ["005", "013", "029", "419", "AG", "AI", "AR", "AW", "BB", "BL", "BO", "BQ", "BR", "BS", "BV", "BZ", "CL", "CO", "CR", "CU", "CW", "DM", "DO", "EC", "FK", "GD", "GF", "GP", "GS", "GT", "GY", "HN", "HT", "JM", "KN", "KY", "LC", "MF", "MQ", "MS", "MX", "NI", "PA", "PE", "PR", "PY", "SR", "SV", "SX", "TC", "TT", "UY", "VC", "VE", "VG", "VI"],
    EU: ["AT", "BE", "BG", "CY", "CZ", "DE", "DK", "EE", "ES", "EU", "FI", "FR", "GR", "HR", "HU", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PL", "PT", "RO", "SE", "SI", "SK"],
    EZ: ["AT", "BE", "CY", "DE", "EE", "ES", "EZ", "FI", "FR", "GR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"],
    QO: ["AC", "AQ", "CP", "DG", "QO", "TA"],
    UN: ["AD", "AE", "AF", "AG", "AL", "AM", "AO", "AR", "AT", "AU", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BN", "BO", "BR", "BS", "BT", "BW", "BY", "BZ", "CA", "CD", "CF", "CG", "CH", "CI", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "ER", "ES", "ET", "FI", "FJ", "FM", "FR", "GA", "GB", "GD", "GE", "GH", "GM", "GN", "GQ", "GR", "GT", "GW", "GY", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IN", "IQ", "IR", "IS", "IT", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MG", "MH", "MK", "ML", "MM", "MN", "MR", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NE", "NG", "NI", "NL", "NO", "NP", "NR", "NZ", "OM", "PA", "PE", "PG", "PH", "PK", "PL", "PT", "PW", "PY", "QA", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SI", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SY", "SZ", "TD", "TG", "TH", "TJ", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TZ", "UA", "UG", "UN", "US", "UY", "UZ", "VC", "VE", "VN", "VU", "WS", "YE", "ZA", "ZM", "ZW"]
  };
  var s = /-u(?:-[0-9a-z]{2,8})+/gi;
  function _(e, a, t = Error) {
    if (!e) {
      throw new t(a);
    }
  }
  function o(e, a, t) {
    var n = a.split("-");
    var i = n[0];
    var s = n[1];
    var _ = n[2];
    var o = true;
    if (_ && _[0] === "$") {
      var c = _[1] !== "!";
      var u = (c ? t[_.slice(1)] : t[_.slice(2)]).map(function (e) {
        return r[e] || [e];
      }).reduce(function (e, a) {
        return (0, d.p)((0, d.p)([], e, true), a, true);
      }, []);
      o &&= u.indexOf(e.region || "") > 1 == c;
    } else {
      o &&= !e.region || _ === "*" || _ === e.region;
    }
    o &&= !e.script || s === "*" || s === e.script;
    o &&= !e.language || i === "*" || i === e.language;
    return o;
  }
  function c(e) {
    return [e.language, e.script, e.region].filter(Boolean).join("-");
  }
  function u(e, a, t) {
    for (var n = 0, d = t.matches; n < d.length; n++) {
      var i = d[n];
      var r = o(e, i.desired, t.matchVariables) && o(a, i.supported, t.matchVariables);
      if (!i.oneway && !r) {
        r = o(e, i.supported, t.matchVariables) && o(a, i.desired, t.matchVariables);
      }
      if (r) {
        var s = i.distance * 10;
        if (t.paradigmLocales.indexOf(c(e)) > -1 != t.paradigmLocales.indexOf(c(a)) > -1) {
          return s - 1;
        }
        return s;
      }
    }
    throw Error("No matching distance found");
  }
  function l(e) {
    return Intl.getCanonicalLocales(e)[0];
  }
  function y(e, t = n.X.locales) {
    try {
      var r;
      var o;
      r = [e];
      o = n.X.defaultLocale;
      let c = function (e, t, n, r, o, c) {
        if (n.localeMatcher === "lookup") {
          m = function (e, a, t) {
            var n = {
              locale: ""
            };
            for (var d = 0; d < a.length; d++) {
              var i = a[d];
              var r = i.replace(s, "");
              var _ = function (e, a) {
                var t = a;
                while (true) {
                  if (e.indexOf(t) > -1) {
                    return t;
                  }
                  var n = t.lastIndexOf("-");
                  if (!~n) {
                    return;
                  }
                  if (n >= 2 && t[n - 2] === "-") {
                    n -= 2;
                  }
                  t = t.slice(0, n);
                }
              }(e, r);
              if (_) {
                n.locale = _;
                if (i !== r) {
                  n.extension = i.slice(r.length, i.length);
                }
                return n;
              }
            }
            n.locale = t();
            return n;
          }(Array.from(e), t, c);
        } else {
          g = Array.from(e);
          S = [];
          C = t.reduce(function (e, a) {
            var t = a.replace(s, "");
            S.push(t);
            e[t] = a;
            return e;
          }, {});
          if ((h === undefined && (h = 838), f = Infinity, E = {
            matchedDesiredLocale: "",
            distances: {}
          }, S.forEach(function (e, t) {
            E.distances[e] ||= {};
            g.forEach(function (n) {
              var r;
              var s;
              var _;
              var o;
              var c;
              var l;
              r = new Intl.Locale(e).maximize();
              s = new Intl.Locale(n).maximize();
              _ = {
                language: r.language,
                script: r.script || "",
                region: r.region || ""
              };
              o = {
                language: s.language,
                script: s.script || "",
                region: s.region || ""
              };
              c = 0;
              l = function () {
                var e;
                var t;
                if (!a) {
                  var n = (t = (e = i["written-new"][0]) == null ? undefined : e.paradigmLocales) == null ? undefined : t._locales.split(" ");
                  var r = i["written-new"].slice(1, 5);
                  a = {
                    matches: i["written-new"].slice(5).map(function (e) {
                      var a = Object.keys(e)[0];
                      var t = e[a];
                      return {
                        supported: a,
                        desired: t._desired,
                        distance: +t._distance,
                        oneway: t.oneway === "true"
                      };
                    }, {}),
                    matchVariables: r.reduce(function (e, a) {
                      var t = Object.keys(a)[0];
                      var n = a[t];
                      e[t.slice(1)] = n._value.split("+");
                      return e;
                    }, {}),
                    paradigmLocales: (0, d.p)((0, d.p)([], n, true), n.map(function (e) {
                      return new Intl.Locale(e.replace(/_/g, "-")).maximize().toString();
                    }), true)
                  };
                }
                return a;
              }();
              if (_.language !== o.language) {
                c += u({
                  language: r.language,
                  script: "",
                  region: ""
                }, {
                  language: s.language,
                  script: "",
                  region: ""
                }, l);
              }
              if (_.script !== o.script) {
                c += u({
                  language: r.language,
                  script: _.script,
                  region: ""
                }, {
                  language: s.language,
                  script: _.script,
                  region: ""
                }, l);
              }
              if (_.region !== o.region) {
                c += u(_, o, l);
              }
              var y = c + 0 + t * 40;
              E.distances[e][n] = y;
              if (y < f) {
                f = y;
                E.matchedDesiredLocale = e;
                E.matchedSupportedLocale = n;
              }
            });
          }), f >= h && (E.matchedDesiredLocale = undefined, E.matchedSupportedLocale = undefined), L = E).matchedSupportedLocale && L.matchedDesiredLocale) {
            p = L.matchedSupportedLocale;
            v = C[L.matchedDesiredLocale].slice(L.matchedDesiredLocale.length) || undefined;
          }
          m = p ? {
            locale: p,
            extension: v
          } : {
            locale: c()
          };
        }
        if (m == null) {
          m = {
            locale: c(),
            extension: ""
          };
        }
        var m;
        var w;
        var g;
        var p;
        var v;
        var S;
        var C;
        var h;
        var f;
        var E;
        var L;
        var A = m.locale;
        var M = o[A];
        var N = {
          locale: "en",
          dataLocale: A
        };
        w = m.extension ? function (e) {
          _(e === e.toLowerCase(), "Expected extension to be lowercase");
          _(e.slice(0, 3) === "-u-", "Expected extension to be a Unicode locale extension");
          for (var a, t = [], n = [], d = e.length, i = 3; i < d;) {
            var r = e.indexOf("-", i);
            var s = undefined;
            s = r === -1 ? d - i : r - i;
            var o = e.slice(i, i + s);
            _(s >= 2, "Expected a subtag to have at least 2 characters");
            if (a === undefined && s != 2) {
              if (t.indexOf(o) === -1) {
                t.push(o);
              }
            } else if (s === 2) {
              a = {
                key: o,
                value: ""
              };
              if (n.find(function (e) {
                return e.key === (a == null ? undefined : a.key);
              }) === undefined) {
                n.push(a);
              }
            } else if ((a == null ? undefined : a.value) === "") {
              a.value = o;
            } else {
              _(a !== undefined, "Expected keyword to be defined");
              a.value += "-" + o;
            }
            i += s + 1;
          }
          return {
            attributes: t,
            keywords: n
          };
        }(m.extension).keywords : [];
        var T = [];
        var G = function (e) {
          var a;
          var t;
          var d = (M == null ? undefined : M[e]) ?? [];
          _(Array.isArray(d), `keyLocaleData for ${e} must be an array`);
          var i = d[0];
          _(i === undefined || typeof i == "string", "value must be a string or undefined");
          var r = undefined;
          var s = w.find(function (a) {
            return a.key === e;
          });
          if (s) {
            var o = s.value;
            if (o !== "") {
              if (d.indexOf(o) > -1) {
                r = {
                  key: e,
                  value: i = o
                };
              }
            } else if (d.indexOf("true") > -1) {
              r = {
                key: e,
                value: i = "true"
              };
            }
          }
          var c = n[e];
          _(c == null || typeof c == "string", "optionsValue must be a string or undefined");
          if (typeof c == "string") {
            a = e.toLowerCase();
            t = c.toLowerCase();
            _(a !== undefined, "ukey must be defined");
            if ((c = t) === "") {
              c = "true";
            }
          }
          if (c !== i && d.indexOf(c) > -1) {
            i = c;
            r = undefined;
          }
          if (r) {
            T.push(r);
          }
          N[e] = i;
        };
        for (var P = 0; P < r.length; P++) {
          G(r[P]);
        }
        if (T.length > 0) {
          A = function (e, a, t) {
            _(e.indexOf("-u-") === -1, "Expected locale to not have a Unicode locale extension");
            var n;
            var d = "-u";
            for (var i = 0; i < a.length; i++) {
              var r = a[i];
              d += `-${r}`;
            }
            for (var s = 0; s < t.length; s++) {
              var o = t[s];
              var c = o.key;
              var u = o.value;
              d += `-${c}`;
              if (u !== "") {
                d += `-${u}`;
              }
            }
            if (d === "-u") {
              return l(e);
            }
            var y = e.indexOf("-x-");
            return l(y === -1 ? e + d : e.slice(0, y) + d + e.slice(y));
          }(A, [], T);
        }
        N.locale = A;
        return N;
      }(t, Intl.getCanonicalLocales(r), {
        localeMatcher: "best fit"
      }, [], {}, function () {
        return o;
      }).locale;
      return (0, n.J)(c);
    } catch {
      return n.X.defaultLocale;
    }
  }
  e.s(["f", 0, y], 697069);
  let m = new Set(n.X.locales);
  let w = e => m.has(e) ? e : y(e);
  let g = e => {
    if (typeof e == "string") {
      return w(e);
    }
  };
  let p = e => {
    if (!e) {
      return null;
    }
    try {
      let a = JSON.parse(e);
      if (a === null || typeof a != "object" || Array.isArray(a)) {
        return null;
      }
      return a;
    } catch {
      return null;
    }
  };
  let v = e => {
    if (!e) {
      return {};
    }
    let a = g(e.computedPreferredLocale);
    let t = g(e.explicitlyOverriddenLocale);
    return {
      ...(a ? {
        computedPreferredLocale: a
      } : {}),
      ...(t ? {
        explicitlyOverriddenLocale: t
      } : {})
    };
  };
  e.s(["R", 0, e => v(p(e)).computedPreferredLocale, "b", 0, ({
    explicitlyOverriddenLocale: e,
    existingCookieValue: a
  }) => {
    let t = v(p(a));
    return JSON.stringify({
      ...(t.computedPreferredLocale ? {
        computedPreferredLocale: t.computedPreferredLocale
      } : {}),
      explicitlyOverriddenLocale: w(e),
      v: 1
    });
  }], 707157);
  let S = navigator.language;
  let C = "https";
  let h = "chatgpt.com/ces";
  let f = {
    disableClientPersistence: true,
    integrations: {
      "Segment.io": {
        apiHost: `${h}/v1`,
        host: `${C}://${h}`,
        protocol: C
      }
    }
  };
  let E = {
    writeKey: "oai",
    cdnURL: `${C}://${h}`
  };
  e.s(["i", 0, f, "E", 0, E, "l", 0, {
    CancellationOtpStepViewed: {
      segmentEventName: "Cancellation OTP Step Viewed",
      statsigEventName: "dotcom_cancellation_otp_step_viewed"
    },
    CancellationOtpSendAccepted: {
      segmentEventName: "Cancellation OTP Send Accepted",
      statsigEventName: "dotcom_cancellation_otp_send_accepted"
    },
    CancellationOtpSendFailed: {
      segmentEventName: "Cancellation OTP Send Failed",
      statsigEventName: "dotcom_cancellation_otp_send_failed"
    },
    CancellationOtpVerificationSucceeded: {
      segmentEventName: "Cancellation OTP Verification Succeeded",
      statsigEventName: "dotcom_cancellation_otp_verification_succeeded"
    },
    CancellationOtpVerificationFailed: {
      segmentEventName: "Cancellation OTP Verification Failed",
      statsigEventName: "dotcom_cancellation_otp_verification_failed"
    },
    CancellationOtpCodeExpired: {
      segmentEventName: "Cancellation OTP Code Expired",
      statsigEventName: "dotcom_cancellation_otp_code_expired"
    },
    AccordionItemToggled: {
      segmentEventName: "Accordion Item Toggle",
      statsigEventName: "dotcom_accordion_item_toggled"
    },
    AdConverted: {
      segmentEventName: "Ad Conversion",
      statsigEventName: "dotcom_ad_converted"
    },
    AppealAccountVerification: {
      segmentEventName: "Appeal Account Verification",
      statsigEventName: "dotcom_appeal_account_verification"
    },
    BuyingAgent: {
      segmentEventName: "Buying Agent",
      statsigEventName: "dotcom_buying_agent"
    },
    AppEntryReceived: {
      statsigEventName: "dotcom_app_entry_received"
    },
    ButtonClicked: {
      segmentEventName: "Button Clicked",
      statsigEventName: "dotcom_button_clicked"
    },
    ComponentVisibilityChanged: {
      segmentEventName: "Component Visibility Changed",
      statsigEventName: "dotcom_component_visibility_changed"
    },
    FormSubmitted: {
      segmentEventName: "Form Submitted",
      statsigEventName: "dotcom_form_submitted"
    },
    FormError: {
      segmentEventName: "Form Error",
      statsigEventName: "dotcom_form_error"
    },
    FormStarted: {
      segmentEventName: "Form Started",
      statsigEventName: "dotcom_form_started"
    },
    FormProgressed: {
      segmentEventName: "Form Progressed",
      statsigEventName: "dotcom_form_progressed"
    },
    PersonaHandoff: {
      segmentEventName: "Persona Handoff",
      statsigEventName: "dotcom_persona_handoff"
    },
    LinkClicked: {
      segmentEventName: "Link Clicked",
      statsigEventName: "dotcom_link_clicked"
    },
    NavItemClicked: {
      segmentEventName: "Nav Item Clicked",
      statsigEventName: "dotcom_nav_item_clicked"
    },
    LocaleChanged: {
      segmentEventName: "Locale Changed",
      statsigEventName: "dotcom_locale_changed"
    },
    LocalizationFeedbackSubmitted: {
      segmentEventName: "Localization Feedback Submitted",
      statsigEventName: "dotcom_localization_feedback_submitted"
    },
    PageViewed: {
      segmentEventName: "Page View",
      statsigEventName: "dotcom_page_viewed"
    },
    PlaybackProgressed: {
      segmentEventName: "Playback Progressed",
      statsigEventName: "dotcom_playback_progressed"
    },
    SearchQuerySubmitted: {
      segmentEventName: "Search Query Submitted",
      statsigEventName: "dotcom_search_query_submitted"
    },
    SearchResultClicked: {
      segmentEventName: "Search Result Clicked",
      statsigEventName: "dotcom_search_result_clicked"
    },
    SearchResultsGenerated: {
      segmentEventName: "Search Results Generated",
      statsigEventName: "dotcom_search_results_generated"
    },
    TabChanged: {
      segmentEventName: "Tab Changed",
      statsigEventName: "dotcom_tab_changed"
    },
    TagFilterSelected: {
      segmentEventName: "Tag Filter Selected",
      statsigEventName: "dotcom_tag_filter_selected"
    },
    ComponentInteracted: {
      segmentEventName: "Component Interacted",
      statsigEventName: "dotcom_component_interacted"
    }
  }, "A", 0, {
    clientName: "StatsigEventLogger",
    clientApiKey: "client-TkMBNbA46IALRLvxaXzViDknf0Zwj24gHWFC8PedoNI",
    environment: "production"
  }, "h", 0, S], 884543);
}]);