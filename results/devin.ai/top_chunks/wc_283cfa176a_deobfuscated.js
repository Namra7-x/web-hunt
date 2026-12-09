(globalThis.TURBOPACK ||= []).push([typeof document == "object" ? document.currentScript : undefined, [745649, e => {
  var t = e.i(843476);
  var l = e.i(271645);
  var s = e.i(676662);
  var a = e.i(633690);
  var n = e.i(772328);
  var r = e.i(647163);
  var i = e.i(152106);
  var o = e.i(181063);
  var c = e.i(976693);
  let d = [[1, 0, 0], [2, 0, 1], [4, 0, 2], [8, 1, 0], [16, 1, 1], [32, 1, 2], [64, 0, 3], [128, 1, 3]];
  let u = [];
  c.Y.forEach((e, t) => {
    Array.from(e).forEach((e, l) => {
      let s = e.codePointAt(0) - 10240;
      for (let [e, a, n] of d) {
        if (s & e) {
          u.push([l * 2 + a, t * 4 + n]);
        }
      }
    });
  });
  let h = Math.max(...c.Y.map(e => Array.from(e).length)) * 2;
  let f = c.Y.length * 4;
  function _Component({
    className: e
  }) {
    return <svg viewBox={`0 0 ${h} ${f}`} className={e} fill="currentColor" aria-hidden="true">{u.map(([e, l]) => <circle cx={e + 0.5} cy={l + 0.5} r={0.28} key={`${e}-${l}`} />)}</svg>;
  }
  var m = e.i(592273);
  let x = "Upgrade us to Next.js 16 and fix whatever breaks";
  let g = (0, o.k)("Claude Sonnet 5");
  let b = (0, o.k)("Fusion");
  let v = (0, o.s)(g, {
    index: g,
    values: [],
    effort: 1
  });
  let k = e => ({
    ...v,
    ...e
  });
  let y = 6100 + x.length * 22;
  let j = y + 9200;
  let N = [{
    at: 900,
    line: {
      kind: "user",
      text: "/model"
    },
    picker: k({})
  }, {
    at: 1500,
    picker: k({
      highlight: g + 1
    })
  }, {
    at: 1800,
    picker: k({
      highlight: g + 2
    })
  }, {
    at: 2100,
    picker: k({
      highlight: b
    })
  }, {
    at: 2900,
    picker: k({
      highlight: b,
      focused: 0,
      expanded: true
    })
  }, {
    at: 3700,
    picker: k({
      highlight: b,
      focused: 1,
      expanded: true
    })
  }, {
    at: 4400,
    picker: k({
      highlight: b,
      focused: 1
    })
  }, {
    at: 5200,
    line: {
      kind: "model-set"
    }
  }, {
    at: 6100,
    line: {
      kind: "prompt"
    },
    spinner: "Thinking"
  }, {
    at: y + 700,
    line: {
      kind: "tool",
      who: "sidekick",
      title: "Read package.json"
    },
    spinner: "Exploring"
  }, {
    at: y + 1000,
    line: {
      kind: "tool",
      who: "sidekick",
      title: "Searched for \"cookies()|params\\.|middleware\" · 31 matches in app"
    },
    spinner: "Exploring"
  }, {
    at: y + 1500,
    line: {
      kind: "tool",
      who: "sidekick",
      title: "Ran command",
      body: ["$ npx @next/codemod@latest upgrade latest", "✔ next 14.2.3 → 16.3.1 · react 18.3.1 → 19.2.0", "✔ Applied 2 codemods"],
      tail: "Exited with code 0"
    },
    spinner: "Thinking"
  }, {
    at: y + 2600,
    line: {
      kind: "tool",
      who: "sidekick",
      title: "Ran command",
      body: ["$ npm run build", "Type error: 'params' is a Promise in app/blog/[slug]/page.tsx:9", "Error: middleware.ts is no longer supported, rename it to proxy.ts"],
      tail: "Exited with code 1"
    },
    spinner: "Thinking"
  }, {
    at: y + 3600,
    line: {
      kind: "text",
      text: "Two breaking changes left: request APIs are async now (params, searchParams, cookies) and middleware.ts became proxy.ts. The codemod handled the imports; I'll fix the 6 remaining call sites and rename the file."
    },
    spinner: "Editing"
  }, {
    at: y + 4400,
    line: {
      kind: "edit",
      file: "app/blog/[slug]/page.tsx",
      lines: [{
        n: 9,
        op: "-",
        text: "export default function Page({ params }: { params: { slug: string } }) {"
      }, {
        n: 9,
        op: "+",
        text: "export default async function Page({ params }: { params: Promise<{ slug: string }> }) {"
      }, {
        n: 10,
        op: "+",
        text: "  const { slug } = await params;"
      }]
    },
    spinner: "Editing"
  }, {
    at: y + 4900,
    line: {
      kind: "edit",
      file: "app/api/me/route.ts",
      lines: [{
        n: 14,
        op: "-",
        text: "const session = cookies().get(\"session\")?.value;"
      }, {
        n: 14,
        op: "+",
        text: "const session = (await cookies()).get(\"session\")?.value;"
      }]
    },
    spinner: "Editing"
  }, {
    at: y + 5300,
    line: {
      kind: "tool",
      who: "lead",
      title: "Renamed middleware.ts → proxy.ts",
      tail: "4 +  export function proxy(request: NextRequest) {"
    },
    spinner: "Testing"
  }, {
    at: y + 5900,
    line: {
      kind: "tool",
      who: "sidekick",
      title: "Ran command",
      body: ["$ npm run build && npm test", "✓ Compiled successfully in 14.2s", "Tests: 212 passed, 212 total"],
      tail: "Exited with code 0"
    },
    spinner: "Thinking"
  }, {
    at: y + 6900,
    line: {
      kind: "tool",
      who: "sidekick",
      title: "Ran command",
      body: ["$ git checkout -b chore/next-16 && git commit -am \"Upgrade to Next.js 16\"", "[chore/next-16 9b1e4c2] 23 files changed, 187 insertions(+), 141 deletions(-)"],
      tail: "Exited with code 0"
    },
    spinner: "Thinking"
  }, {
    at: y + 7700,
    line: {
      kind: "text",
      text: "Upgraded to Next.js 16.3 and React 19.2. Fixed 6 async request API call sites, moved middleware.ts to proxy.ts, build and all 212 tests pass. Committed on chore/next-16."
    }
  }, {
    at: j,
    line: {
      kind: "user",
      text: "/handoff Open a PR and fix anything CI or review flags"
    },
    status: "Connecting to Devin"
  }, {
    at: j + 900,
    status: "Gathering context for handoff"
  }, {
    at: j + 2000,
    status: "Creating Devin session"
  }, {
    at: j + 3000,
    line: {
      kind: "handoff-done"
    }
  }];
  let M = N[N.length - 1].at + 6000;
  function _Component2() {
    return <div className="flex gap-[2ch] leading-[1.25]"><_Component className="h-[5em] w-auto shrink-0" /><div className="flex min-w-0 flex-col"><span> </span><span style={{
          color: c.N.text
        }}>Devin CLI</span><span style={{
          color: c.N.textMuted
        }}>v2026.9.2 · Teams · 1.0M token context</span><span> </span></div></div>;
  }
  function $({
    children: e
  }) {
    return <div className="flex"><span className="w-full px-1.5" style={{
        background: c.N.userMessage,
        color: c.N.text
      }}>{c.k.prompt} {e}</span></div>;
  }
  function C({
    text: e,
    typed: l,
    typing: s
  }) {
    return <div className="relative flex"><span className="invisible w-full px-1.5" aria-hidden={true}>{c.k.prompt} {e}</span><span className="absolute inset-0 flex"><span className="w-full px-1.5" style={{
          background: c.N.userMessage,
          color: c.N.text
        }}>{c.k.prompt} {e.slice(0, l)}{s ? <L /> : null}</span></span></div>;
  }
  function P() {
    let e = (0, l.useRef)(null);
    let t = (0, l.useRef)(null);
    let s = (0, l.useRef)(0);
    let a = (0, l.useRef)(0);
    (0, l.useLayoutEffect)(() => {
      let l = e.current;
      let n = t.current;
      if (!l || !n) {
        return;
      }
      let r = () => {
        s.current = Math.min(0, l.clientHeight - n.offsetHeight);
        if (s.current > a.current) {
          a.current = s.current;
          n.style.transform = `translateY(${a.current}px)`;
        }
      };
      r();
      let i = new ResizeObserver(r);
      i.observe(l);
      i.observe(n);
      return () => i.disconnect();
    }, []);
    return {
      viewportRef: e,
      contentRef: t,
      step: (e, l) => {
        let n = t.current;
        let r = s.current;
        let i = a.current;
        if (!n || i === r) {
          return;
        }
        let o = r + (i - r) * Math.exp(-e / 120);
        a.current = l || Math.abs(o - r) < 0.5 ? r : o;
        n.style.transform = `translateY(${a.current}px)`;
      }
    };
  }
  function S({
    last: e
  }) {
    return <span aria-hidden="true" className="relative w-[1ch] shrink-0 self-stretch"><span className={(0, r.f)("absolute left-1/2 top-0 w-px -translate-x-1/2", e ? "h-1/2" : "bottom-0")} style={{
        background: c.N.textMuted
      }} />{e ? <span className="absolute left-1/2 top-1/2 right-0 h-px" style={{
        background: c.N.textMuted
      }} /> : null}</span>;
  }
  function T({
    who: e,
    title: l,
    body: s,
    tail: a,
    inProgress: n
  }) {
    let r = e === "sidekick" ? n ? c.k.sidekickToolInProgress : c.k.sidekickTool : n ? c.k.toolDotInProgress : c.k.toolDot;
    let i = e === "sidekick" ? c.N.textMuted : c.N.success;
    let o = [...(s ?? []), ...(a ? [a] : [])];
    return <div className="flex flex-col"><div className="flex gap-[1ch]"><span className="w-[1ch] shrink-0 text-center" style={{
          color: i
        }}>{r}</span><span style={{
          color: e === "sidekick" ? c.N.textSecondary : c.N.text
        }}>{l}</span></div>{o.map((e, l) => <div className="flex gap-[1ch]" style={{
        color: c.N.textMuted
      }} key={e}><S last={l === o.length - 1} /><span className="truncate">{e}</span></div>)}</div>;
  }
  function E({
    file: e,
    lines: l
  }) {
    return <div className="flex flex-col"><div className="flex gap-[1ch]"><span className="w-[1ch] shrink-0 text-center" style={{
          color: c.N.success
        }}>{c.k.toolDot}</span><span style={{
          color: c.N.text
        }}>Edited {e}</span></div>{l.map((e, s) => <div className="flex gap-[1ch]" key={`${e.op}${e.n}`}><S last={s === l.length - 1} /><span className="flex min-w-0 flex-1 gap-[1ch] truncate px-1.5" style={{
          background: e.op === "+" ? c.N.diffInsert : c.N.diffDelete
        }}><span className="w-[2ch] shrink-0 text-right tabular-nums" style={{
            color: c.N.textMuted
          }}>{e.n}</span><span className="shrink-0" style={{
            color: e.op === "+" ? c.N.success : c.N.error
          }}>{e.op}</span><span className="truncate" style={{
            color: c.N.text
          }}>{e.text}</span></span></div>)}</div>;
  }
  function F() {
    return <div className="flex flex-col"><div className="flex gap-[1ch]"><span className="w-[1ch]" style={{
          color: c.N.success
        }}>{c.k.check}</span><span style={{
          color: c.N.text
        }}>Handed task off to cloud Devin. Press <span style={{
            color: c.N.textMuted
          }}>{c.k.arrowDown}</span> down to preview, or view in your browser:</span></div><div className="pl-[2ch]" style={{
        color: c.N.accent
      }}>https://app.devin.ai/sessions/8c41f0e2</div></div>;
  }
  function L({
    className: e
  }) {
    return <span className={(0, r.f)("inline-block h-[1.1em] w-[1ch] translate-y-[0.2em] bg-white/85", e)} />;
  }
  e.s(["Banner", 0, _Component2, "EditCard", 0, E, "ToolCard", 0, T, "UserLine", 0, $, "default", 0, function ({
    className: e
  }) {
    var o;
    var d;
    let u = (0, n.f)();
    let [h, f] = (0, l.useState)(u ? N.length : 0);
    let [p, g] = (0, l.useState)(u ? x.length : 0);
    let [b, v] = (0, l.useState)(0);
    let [k, S] = (0, l.useState)(0);
    let R = (0, l.useRef)(0);
    let {
      viewportRef: H,
      contentRef: I,
      step: A
    } = P();
    let D = (0, a.f)(H);
    (0, s.f)((e, t) => {
      if (!D || (A(t, !!u), u)) {
        return;
      }
      R.current = (R.current + t) % M;
      let l = R.current;
      f(function (e) {
        let t = 0;
        for (let l = 0; l < N.length; l++) {
          if (N[l].at <= e) {
            t = l + 1;
          } else {
            break;
          }
        }
        return t;
      }(l));
      g(l < 6100 ? 0 : Math.min(x.length, Math.floor((l - 6100) / 22)));
      v(Math.floor(l / 80) % c.x.length);
      let s = l >= j ? j : y;
      S(Math.max(0, Math.floor((l - s) / 1000)));
    });
    let _ = N.slice(0, h);
    let O = _[_.length - 1];
    let G = O?.line?.kind === "prompt" && p < x.length;
    let B = !G && O?.spinner;
    let K = O?.status;
    let q = O?.picker;
    let W = !!O && O.at >= 5200;
    o = O?.line;
    d = !!B;
    let U = o && d ? o.kind === "tool" ? o.who : o.kind === "edit" || o.kind === "text" ? "lead" : null : null;
    let Y = !q && !B && !K && !G;
    return <m.f className={e} bodyClassName="flex flex-col"><div ref={H} className="relative min-h-0 flex-1 overflow-hidden whitespace-pre-wrap" style={{
        color: c.N.text
      }}><div ref={I} className="flex flex-col gap-[1lh] px-4 pt-4 pb-3 will-change-transform sm:px-5"><_Component2 />{_.map((e, l) => {
            let {
              line: s
            } = e;
            if (!s) {
              return null;
            }
            let a = l === _.length - 1;
            switch (s.kind) {
              case "user":
                return <$ key={l}>{s.text}</$>;
              case "model-set":
                return <div style={{
                  color: c.N.textMuted
                }} key={l}> <span style={{
                    color: c.N.success
                  }}>{c.k.check}</span> Model set to Fusion</div>;
              case "prompt":
                return <C text={x} typed={p} typing={G} key={l} />;
              case "tool":
                return <T who={s.who} title={s.title} body={s.body} tail={s.tail} inProgress={a && !!B} key={l} />;
              case "edit":
                return <E file={s.file} lines={s.lines} key={l} />;
              case "text":
                return <div className="pl-[1ch]" style={{
                  color: c.N.text
                }} key={l}>{s.text}</div>;
              case "handoff-done":
                return <F key={l} />;
            }
          })}{q ? <div className="flex flex-col whitespace-pre"><i.ModelPickerPanel state={q} /></div> : <div className={(0, r.f)("flex", !B && !K && "invisible")} style={{
            color: c.N.textMuted
          }} aria-hidden={!B && !K || undefined}><span className="w-[3ch] shrink-0 overflow-hidden whitespace-nowrap" style={{
              color: c.N.accent
            }}>{c.x[b]}</span><span>{K ? `${K}${c.k.ellipsis}` : <t.Fragment>{B || "Thinking"} · {k}s <span className="hidden sm:inline">(esc twice to interrupt)</span></t.Fragment>}</span></div>}</div></div>{!q && <div className="shrink-0 px-4 pb-3 whitespace-pre sm:px-5"><div className="border-t" style={{
          borderColor: c.N.border
        }} /><div className="flex items-baseline gap-[1ch]"><span style={{
            color: c.N.text
          }}>{c.k.prompt}</span><span className="truncate" style={{
            color: c.N.textMuted
          }}><L className={(0, r.f)(!Y && "invisible")} />{c.y}</span></div><div className="border-t" style={{
          borderColor: c.N.border
        }} /><div className="truncate" style={{
          color: c.N.textMuted
        }}>{W ? <t.Fragment>Fusion · <span style={{
              color: U === "sidekick" ? c.N.textMuted : c.N.text
            }}>Claude Fable 5.1</span> {c.k.arrowRight} <span style={{
              color: U === "sidekick" ? c.N.text : c.N.textMuted
            }}>SWE-2 High</span></t.Fragment> : "Claude Sonnet 5 Medium"}</div></div>}</m.f>;
  }, "useBottomAnchor", 0, P], 745649);
}, 152106, 592273, 976693, 181063, e => {
  var t = e.i(843476);
  var l = e.i(271645);
  e.i(526744);
  var s = e.i(730628);
  var s = s;
  var a = e.i(647163);
  function _Component4({
    children: e,
    className: l,
    bodyClassName: r,
    decorative: i = true
  }) {
    return <div className={(0, a.f)("cli-term flex flex-col overflow-hidden rounded-[6px] border border-white/10 bg-[#101010] text-[#e7e7e7] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] select-none", s.f.variable, l)} style={{
      "--font-mono": "\"CliArrows\", var(--font-jetbrains-mono), var(--font-geist-mono), ui-monospace, monospace"
    }} aria-hidden={i || undefined}><div className="flex shrink-0 items-center gap-2 px-4 pt-3 pb-1"><span className="h-[10px] w-[10px] rounded-full bg-[#ff5f57]" /><span className="h-[10px] w-[10px] rounded-full bg-[#febc2e]" /><span className="h-[10px] w-[10px] rounded-full bg-[#28c840]" /></div><div className={(0, a.f)("min-h-0 flex-1 font-mono text-[12px] leading-[1.6] sm:text-[13px]", r)}>{e}</div></div>;
  }
  e.s(["f", 0, _Component4], 592273);
  let r;
  let i = (e, t, l, s) => ({
    input: e,
    cached: t,
    output: l,
    pos: s
  });
  let o = {
    kind: "toggle",
    label: "Fast Mode",
    options: ["Off", "On"]
  };
  let c = [{
    name: "Claude Fable 5.1",
    badge: "new",
    effort: {
      levels: ["Low", "Medium", "High", "Max"],
      index: 1
    },
    controls: [],
    price: i("$10 / 1M", "$0.25 / 1M", "$50 / 1M", 0.78)
  }, {
    name: "Claude Haiku 4.5",
    controls: [],
    price: i("$1 / 1M", "$0.1 / 1M", "$5 / 1M", 0.36)
  }, {
    name: "Claude Opus 5",
    effort: {
      levels: ["Low", "Medium", "High", "Max"],
      index: 1
    },
    controls: [o],
    price: i("$5 / 1M", "$0.5 / 1M", "$25 / 1M", 0.66),
    fastPrice: i("$30 / 1M", "$3 / 1M", "$150 / 1M", 0.98)
  }, {
    name: "Claude Sonnet 5",
    effort: {
      levels: ["Low", "Medium", "High", "Max"],
      index: 1
    },
    controls: [],
    price: i("$3 / 1M", "$0.3 / 1M", "$15 / 1M", 0.56)
  }, {
    name: "DeepSeek V4 Flash",
    effort: {
      levels: ["Low", "High", "Max"],
      index: 1
    },
    controls: [],
    price: i("$0.14 / 1M", "$0.028 / 1M", "$0.28 / 1M", 0.04)
  }, {
    name: "DeepSeek V4 Pro",
    effort: {
      levels: ["Low", "High", "Max"],
      index: 1
    },
    controls: [],
    price: i("$0.6 / 1M", "$0.12 / 1M", "$1.7 / 1M", 0.26)
  }, {
    name: "Fusion",
    badge: "promo",
    effort: {
      levels: ["Low", "Medium", "High", "Max"],
      index: 2
    },
    controls: [{
      kind: "list",
      label: "Lead",
      options: ["Claude Fable 5.1", "GPT-6 Astra", "GPT-5.6 Sol", "Claude Opus 5"]
    }, {
      kind: "list",
      label: "Sidekick",
      options: ["SWE-2 High", "GPT-5.6 Luna High Thinking", "SWE-1.7 Medium", "GLM-5.2 High", "GPT-5.6 Sol High Thinking"]
    }, o]
  }, {
    name: "Gemini 3.7 Flash",
    effort: {
      levels: ["Low", "Medium", "High"],
      index: 1
    },
    controls: [],
    price: i("$0.5 / 1M", "$0.05 / 1M", "$3 / 1M", 0.22)
  }, {
    name: "GLM-5.3",
    effort: {
      levels: ["Medium", "High", "Max"],
      index: 2
    },
    controls: [],
    price: i("$0.6 / 1M", "$0.11 / 1M", "$2.2 / 1M", 0.26)
  }, {
    name: "GPT-5.6 Luna",
    effort: {
      levels: ["Minimal", "Low", "Medium", "High", "XHigh"],
      index: 2
    },
    controls: [o],
    price: i("$0.4 / 1M", "$0.04 / 1M", "$2.4 / 1M", 0.2),
    fastPrice: i("$2.5 / 1M", "$0.25 / 1M", "$15 / 1M", 0.52)
  }, {
    name: "GPT-5.6 Sol",
    effort: {
      levels: ["Minimal", "Low", "Medium", "High", "XHigh"],
      index: 2
    },
    controls: [o],
    price: i("$1.2 / 1M", "$0.12 / 1M", "$6 / 1M", 0.38),
    fastPrice: i("$8 / 1M", "$0.8 / 1M", "$40 / 1M", 0.74)
  }, {
    name: "GPT-6 Astra",
    badge: "new",
    effort: {
      levels: ["Minimal", "Low", "Medium", "High", "XHigh"],
      index: 2
    },
    controls: [o],
    price: i("$2 / 1M", "$0.2 / 1M", "$12 / 1M", 0.46),
    fastPrice: i("$12 / 1M", "$1.2 / 1M", "$60 / 1M", 0.8)
  }, {
    name: "Kimi K2.6",
    controls: [],
    price: i("$0.6 / 1M", "$0.1 / 1M", "$2.5 / 1M", 0.26)
  }, {
    name: "SWE-1.7",
    effort: {
      levels: ["Medium", "High"],
      index: 0
    },
    controls: [],
    price: r
  }, {
    name: "SWE-2",
    badge: "new",
    effort: {
      levels: ["Medium", "High"],
      index: 1
    },
    controls: [],
    price: r
  }];
  let d = e => {
    let t = c.find(t => t.name === e);
    if (!t) {
      throw Error(`Unknown model family: ${e}`);
    }
    return t;
  };
  let u = {
    text: "#ffffff",
    textSecondary: "#b0b0b0",
    textMuted: "#7c7c7c",
    accent: "#5ec4ff",
    success: "#4ade80",
    warning: "#dcdcaa",
    info: "#5ec4ff",
    error: "#f44747",
    surfaceElevated: "#1f1f1f",
    surfaceDropdown: "#2a2a2a",
    surfaceDropdownSelected: "#525252",
    userMessage: "#2a2a2a",
    border: "#444444",
    diffInsert: "#0d2818",
    diffDelete: "#2d1517"
  };
  let h = {
    prompt: "❭",
    selectCaret: "❭",
    middleDot: "·",
    dropdownCaret: "▸",
    stepper: "◼",
    expandBelow: "▾",
    badge: "✱",
    arrowUp: "↑",
    arrowDown: "↓",
    arrowLeft: "←",
    arrowRight: "→",
    ellipsis: "…",
    toolDot: "⏺",
    toolDotInProgress: "○",
    sidekickTool: "◆",
    sidekickToolInProgress: "◇",
    treeBranch: "└",
    treePipe: "│",
    check: "✓",
    scaleSelected: "●",
    scaleCurrent: "○",
    scaleTrack: "━"
  };
  let f = "Ask Devin to build features, fix bugs, or work on your code";
  let p = {
    new: u.success,
    promo: u.info,
    beta: u.warning
  };
  function _Component3({
    state: {
      search: e,
      highlight: l,
      offset: s,
      efforts: a
    },
    filtered: n,
    rows: r,
    actions: {
      selectRow: i,
      moveHighlight: o,
      stepEffort: d,
      confirm: f
    }
  }) {
    let x = c[l];
    let g = a[x.name];
    let b = Math.max(0, n.indexOf(l));
    return <t.Fragment>{e && <div role="status" style={{
        color: u.textMuted
      }}>Search: {e}</div>}<div className="flex justify-between" style={{
        color: u.textMuted
      }}><button type="button" aria-label="Previous CLI model" disabled={b === 0 || n.length === 0} onClick={() => o(-1)} className="cursor-pointer py-1 disabled:opacity-30">↑</button><button type="button" aria-label="Next CLI model" disabled={b >= n.length - 1} onClick={() => o(1)} className="cursor-pointer py-1 disabled:opacity-30">↓</button></div><div className="flex flex-col" role="group" aria-label="CLI models">{n.slice(s, s + r).map(e => {
          let s = c[e];
          let n = a[s.name];
          return <button type="button" aria-pressed={l === e} title={s.name} onFocus={() => i(e)} onClick={() => i(e)} className="grid cursor-pointer grid-cols-[minmax(0,1fr)_3ch_5ch_6ch] items-center gap-x-[1ch] py-0.5 text-left" style={{
            color: l === e ? u.text : u.textSecondary,
            background: l === e ? u.surfaceElevated : undefined
          }} key={s.name}><span className="flex min-w-0 gap-[1ch]"><span style={{
                color: u.accent
              }}>{l === e ? h.selectCaret : h.middleDot}</span><span className="truncate">{s.name}</span></span><span style={{
              color: s.badge ? p[s.badge] : undefined
            }}>{s.badge ? h.badge : ""}</span><span aria-hidden="true">{s.effort?.levels.map((e, l) => <span style={{
                color: l <= n ? undefined : u.border
              }} key={e}>{h.stepper}</span>)}</span><span>{s.effort?.levels[n]}</span></button>;
        })}{n.length === 0 && <span>No matching models</span>}</div><div className="mt-auto flex flex-wrap items-center gap-1 pt-3" style={{
        color: u.textMuted
      }}>{[-1, 1].map(e => <button type="button" aria-label={e < 0 ? "Decrease model effort" : "Increase model effort"} disabled={!n.includes(l) || !x.effort || (e < 0 ? g === 0 : g === x.effort.levels.length - 1)} onClick={() => d(e)} className="inline-flex size-6 cursor-pointer items-center justify-center hover:bg-white/10 disabled:opacity-30" style={{
          color: u.text
        }} key={e}>{e < 0 ? "←" : "→"}</button>)}<span>effort ·</span><button type="button" disabled={n.length === 0} onClick={f} className="h-6 cursor-pointer px-1 hover:bg-white/10 disabled:opacity-30" style={{
          color: u.text
        }}>↵ confirm</button></div></t.Fragment>;
  }
  function x(e, t, l = 9) {
    return {
      search: "",
      highlight: e,
      offset: Math.max(0, Math.min(e - Math.floor(l / 2), c.length - l)),
      selection: Object.fromEntries(c.map(e => [e.name, e.controls.map(() => 0)])),
      efforts: Object.fromEntries(c.map(e => [e.name, e.effort?.index ?? 0])),
      focused: null,
      expanded: false,
      optionIndex: 0,
      current: t
    };
  }
  e.s(["Y", 0, ["⠀⣴⣾⣶⡄⠀⠀⠀⠀", "⠀⠛⠿⠟⠻⣶⣾⣶⡄", "⠀⣤⣶⣦⣴⠿⢿⠿⠃", "⠀⠻⢿⠿⠃⠀⠀⠀⠀"], "N", 0, u, "A", 0, p, "y", 0, f, "x", 0, ["⡆⠀", "⠇⠀", "⠋⠀", "⠙⠀", "⠸⠀", "⢰⠀", "⢠⡀", "⢀⡄", "⠀⡆", "⠀⠇", "⠀⠋", "⠀⠙", "⠀⠸", "⠀⢰", "⠀⣠", "⢀⣀", "⣀⡀", "⣄⠀", "⡤⠀", "⠤⠄", "⠠⠤", "⠀⠴", "⠀⠲", "⠐⠒", "⠒⠂", "⠓⠀", "⠋⠀", "⠉⠁", "⠈⠉", "⠀⠙", "⠀⠸", "⠀⢰", "⠀⣠", "⠀⣄", "⠀⡆", "⠀⠇", "⠈⠃", "⠘⠁", "⠸⠀", "⢰⠀", "⣠⠀", "⣄⠀", "⡆⠀", "⠇⠀", "⠋⠀", "⠉⠁", "⠈⠉", "⠀⠙", "⠀⠚", "⠐⠒", "⠒⠂", "⠖⠀", "⠦⠀", "⠤⠄", "⠠⠤", "⠀⢤", "⠀⣠", "⢀⣀", "⣀⡀", "⣄⠀"], "k", 0, h], 976693);
  e.s(["l", 0, 9, "s", 0, x, "k", 0, function (e) {
    return c.findIndex(t => t.name === e);
  }], 181063);
  let g = {
    "GPT-5.6 Sol": d("GPT-5.6 Sol").price,
    "GPT-6 Astra": d("GPT-6 Astra").price,
    "Claude Opus 5": d("Claude Opus 5").price,
    "Claude Fable 5.1": d("Claude Fable 5.1").price,
    "SWE-2 High": r,
    "SWE-1.7 Medium": r,
    "GPT-5.6 Luna High Thinking": d("GPT-5.6 Luna").price,
    "GLM-5.2 High": i("$0.6 / 1M", "$0.11 / 1M", "$2.2 / 1M", 0.26),
    "GPT-5.6 Sol High Thinking": d("GPT-5.6 Sol").price
  };
  let b = {
    "GPT-5.6 Sol": d("GPT-5.6 Sol").fastPrice,
    "GPT-6 Astra": d("GPT-6 Astra").fastPrice,
    "Claude Opus 5": d("Claude Opus 5").fastPrice,
    "Claude Fable 5.1": i("$60 / 1M", "$1.5 / 1M", "$300 / 1M", 1)
  };
  let v = c.findIndex(e => e.name === "Fusion");
  let k = Math.max(...c.map(e => e.name.length));
  let y = Math.max(...c.map(e => e.effort?.levels.length ?? 0));
  let j = Math.max(...c.flatMap(e => e.effort?.levels.map(e => e.length) ?? [0]));
  function N(e, t) {
    return e.options[t] ?? e.options[0];
  }
  function M(e, t) {
    if (e.name === "Fusion") {
      let l = N(e.controls[0], t[0]);
      let s = N(e.controls[1], t[1]);
      let a = (t[2] === 1 ? b[l] : undefined) ?? g[l];
      let n = g[s];
      let r = a ? [{
        label: "Input",
        price: a.input
      }, {
        label: "Cached input",
        price: a.cached
      }, {
        label: "Output",
        price: a.output
      }] : [];
      if (n) {
        r.push({
          label: "Sidekick input",
          price: n.input
        }, {
          label: "Sidekick cached",
          price: n.cached
        }, {
          label: "Sidekick output",
          price: n.output
        });
      }
      return {
        columns: r,
        scalePos: a?.pos ?? null
      };
    }
    let l = e.controls.findIndex(e => e === o);
    let s = (l >= 0 && t[l] === 1 ? e.fastPrice : undefined) ?? e.price;
    if (s) {
      return {
        columns: [{
          label: "Input",
          price: s.input
        }, {
          label: "Cached input",
          price: s.cached
        }, {
          label: "Output",
          price: s.output
        }],
        scalePos: s.pos
      };
    } else {
      return {
        columns: [],
        scalePos: null,
        tier: "Free"
      };
    }
  }
  let w = () => undefined;
  let $ = {
    selectRow: w,
    focusRowControl: w,
    chooseOption: w,
    stepRowEffort: w,
    clickStackedControl: w
  };
  function C(e) {
    let t = e.trim().toLowerCase();
    let l = c.map((e, t) => t);
    if (t) {
      return l.filter(e => c[e].name.toLowerCase().includes(t));
    } else {
      return l;
    }
  }
  function P({
    state: e,
    rows: s = 9,
    actions: a = $
  }) {
    let {
      search: n,
      highlight: r,
      offset: i,
      selection: o,
      efforts: d,
      focused: f,
      expanded: m,
      optionIndex: x,
      current: g
    } = e;
    let b = (0, l.useMemo)(() => C(n), [n]);
    let v = c[r];
    let k = o[v.name];
    let y = f === null ? null : v.controls[f];
    let j = M(v, k);
    let w = g && g.index === r ? M(c[g.index], g.values).scalePos : null;
    let L = b.slice(i, i + s);
    let R = i > 0;
    let H = i + s < b.length;
    let I = function (e, t, l, s) {
      let a = e.controls.length;
      let n = l === null ? 0 : l + 1;
      let r = n < a ? e.controls[n].label.toLowerCase() : e.effort ? "effort" : null;
      let i = [];
      if (s) {
        i.push("↑↓ select");
        if (r) {
          i.push(`tab ${r}`);
        }
        i.push("↵ choose", "esc collapse");
      } else if (t?.kind === "list") {
        let e = t.label.toLowerCase();
        i.push("↑ select");
        if (r) {
          i.push(`tab ${r}`);
        }
        i.push(`←→ ${e}`, `↓ expand ${e}`);
        i.push("↵ confirm", "esc cancel");
      } else {
        if (t) {
          i.push("↑↓ select");
          if (r) {
            i.push(`tab ${r}`);
          }
          i.push(`←→ ${t.label.toLowerCase()}`);
        } else {
          i.push("↑↓ select");
          if (a > 0) {
            i.push(`tab ${e.controls[0].label.toLowerCase()}`);
          }
          if (e.effort) {
            i.push("←→ effort");
          }
        }
        i.push("↵ confirm", "esc cancel");
      }
      return i;
    }(v, y, f, m);
    let A = Math.min(j.columns.length, 3);
    let D = Math.max(36, A * 13 + Math.max(0, A - 1) * 3);
    let _ = j.scalePos === null ? -1 : Math.round(j.scalePos * (D - 1));
    let O = w === null ? -1 : Math.round(w * (D - 1));
    return <t.Fragment><div className="border-y py-2" style={{
        borderColor: u.border
      }}><span style={{
          color: u.textMuted
        }}>/</span> {n ? <t.Fragment>{n}<S /></t.Fragment> : <span style={{
          color: u.textMuted
        }}><S />Type to search</span>}</div><div style={{
        color: u.textMuted
      }}>{R ? `  ${h.arrowUp} more above` : " "}</div><div className="flex flex-col">{L.map(e => {
          let l = c[e];
          let s = e === r;
          return <E family={l} highlighted={s} values={o[l.name]} effortIndex={d[l.name]} focused={s ? f : null} expanded={s && m} optionIndex={x} onSelect={() => a.selectRow(e)} onFocusControl={t => a.focusRowControl(e, t)} onChooseOption={a.chooseOption} onStepEffort={t => a.stepRowEffort(e, t)} key={l.name} />;
        })}{b.length === 0 && <div className="pl-[2ch]" style={{
          color: u.textMuted
        }}>No matches</div>}</div><div style={{
        color: u.textMuted
      }}>{H ? `  ${h.arrowDown} more below` : " "}</div>{v.controls.length > 0 && <div className="mt-2 flex flex-col pl-[2ch] lg:hidden">{v.controls.map((e, l) => <F control={e} value={N(e, k[l])} highlighted={true} focused={f === l} expanded={f === l && m} optionIndex={x} truncateValue={false} onClick={e => {
          e.stopPropagation();
          a.clickStackedControl(l);
        }} onChooseOption={e => a.chooseOption(l, e)} key={e.label} />)}</div>}<div className="mt-3 flex flex-col pl-[2ch]">{j.tier ? <div style={{
          color: u.textMuted
        }}>{j.tier}</div> : j.columns.length > 0 ? <t.Fragment><div className="flex leading-none" aria-hidden={true}>{Array.from({
              length: D
            }, (e, l) => l === _ ? <span style={{
              color: u.text
            }} key={l}>{h.scaleSelected}</span> : l === O ? <span style={{
              color: u.textMuted
            }} key={l}>{h.scaleCurrent}</span> : <span style={{
              color: function (e, t) {
                let l = e / Math.max(t - 1, 1);
                let [s, a, n] = l <= 0.5 ? [[0, 165, 88], [245, 142, 58], l * 2] : [[245, 142, 58], [149, 108, 222], (l - 0.5) * 2];
                let r = e => Math.round(s[e] + (a[e] - s[e]) * n);
                return `rgb(${r(0)}, ${r(1)}, ${r(2)})`;
              }(l, D)
            }} key={l}>{h.scaleTrack}</span>)}</div><div className="mt-1 flex gap-[3ch]" style={{
            color: u.textMuted
          }}>{j.columns.map(e => <span className="w-[13ch] truncate" key={e.label}>{e.label}</span>)}</div><div className="flex gap-[3ch]">{j.columns.map(e => <span className="w-[13ch] truncate" key={e.label}>{e.price}</span>)}</div></t.Fragment> : <div className="h-[3lh]" />}</div><div className="mt-3 flex flex-wrap items-baseline gap-x-[2ch] pl-[2ch]"><T label="New" color={p.new} active={v.badge === "new"} /><T label="Promotion" color={p.promo} active={v.badge === "promo"} /><T label="Beta" color={p.beta} active={v.badge === "beta"} />{v.name === "Fusion" && <span style={{
          color: u.textMuted
        }}>· Pairs frontier intelligence with cost-efficient execution</span>}</div><div className="mt-3 whitespace-normal" style={{
        color: u.textMuted
      }}>{I.join(" · ")}</div></t.Fragment>;
  }
  function S() {
    return <span className="inline-block h-[1.1em] w-[1ch] translate-y-[0.2em] bg-white/85" />;
  }
  function T({
    label: e,
    color: l,
    active: s
  }) {
    return <span><span className="font-bold" style={{
        color: l
      }}>{h.badge}</span> <span style={{
        color: s ? l : u.textMuted
      }}>{e}</span></span>;
  }
  function E({
    family: e,
    highlighted: l,
    values: s,
    effortIndex: n,
    focused: r,
    expanded: i,
    optionIndex: o,
    onSelect: c,
    onFocusControl: d,
    onChooseOption: f,
    onStepEffort: m
  }) {
    let x = l ? u.accent : u.textSecondary;
    let g = l && r === null;
    let b = g ? u.accent : l ? u.text : u.textSecondary;
    let v = g ? u.accent : l ? u.text : u.textMuted;
    return <div className="relative flex cursor-default items-baseline" style={{
      background: l ? u.surfaceElevated : undefined
    }} onClick={e => {
      e.stopPropagation();
      c();
    }}><span className={(0, a.f)("w-[1ch]", l && "font-bold")} style={{
        color: x
      }}>{l ? h.selectCaret : h.middleDot}</span><span className={(0, a.f)("ml-[1ch] shrink-0", l && "font-bold")} style={{
        color: x,
        width: `${k}ch`
      }}>{e.name}</span><span className="ml-[2ch] w-[1ch] font-bold" style={{
        color: e.badge ? p[e.badge] : undefined
      }}>{e.badge ? h.badge : " "}</span><span className="ml-[2ch] flex items-baseline"><span className="w-[1ch] cursor-pointer" style={{
          color: u.accent
        }} onClick={e => {
          e.stopPropagation();
          m(-1);
        }}>{g && e.effort ? h.arrowLeft : " "}</span><span className="ml-[1ch]" style={{
          width: `${y}ch`
        }}>{e.effort && e.effort.levels.map((e, l) => <span style={{
            color: l <= n ? b : u.border
          }} className="cursor-pointer" onClick={e => {
            e.stopPropagation();
            m(l - n);
          }} key={l}>{h.stepper}</span>)}</span><span className="ml-[1ch] w-[1ch] cursor-pointer" style={{
          color: u.accent
        }} onClick={e => {
          e.stopPropagation();
          m(1);
        }}>{g && e.effort ? h.arrowRight : " "}</span><span className="ml-[1ch]" style={{
          color: v,
          width: `${j}ch`
        }}>{e.effort ? e.effort.levels[n] : ""}</span></span>{e.controls.length > 0 && <span className="ml-[2ch] hidden items-baseline gap-[3ch] lg:flex">{e.controls.map((e, a) => <F control={e} value={N(e, s[a])} highlighted={l} focused={r === a} expanded={r === a && i} optionIndex={o} truncateValue={true} onClick={e => {
          e.stopPropagation();
          d(a);
        }} onChooseOption={e => f(a, e)} key={e.label} />)}</span>}</div>;
  }
  function F({
    control: e,
    value: l,
    highlighted: s,
    focused: n,
    expanded: r,
    optionIndex: i,
    truncateValue: o,
    onClick: c,
    onChooseOption: d
  }) {
    let f = e.kind === "toggle" && l === "Off";
    let p = n ? u.text : u.textMuted;
    let m = n ? u.accent : f ? u.textMuted : s ? u.text : u.textSecondary;
    let x = o && l.length > 13 ? l.slice(0, 12) + h.ellipsis : l;
    return <span className="relative flex cursor-pointer items-baseline" onClick={c}>{e.kind === "toggle" && <span className="w-[1ch] font-bold" style={{
        color: u.accent
      }}>{n ? h.arrowLeft : " "}</span>}<span className={(0, a.f)(e.kind === "toggle" && "ml-[1ch]", n && "font-bold")} style={{
        color: p
      }}>{e.label}</span><span className="relative ml-[1ch]"><span className={(0, a.f)(n && "font-bold")} style={{
          color: m
        }}>{x}</span>{e.kind === "list" && o && <span className="inline-block" style={{
          width: `${13 - x.length}ch`
        }} />}{e.kind === "list" && r && <L options={e.options} highlighted={i} onChoose={d} />}</span>{e.kind === "list" && <span className={(0, a.f)("ml-[1ch]", n && "font-bold")} style={{
        color: u.accent
      }}>{h.expandBelow}</span>}{e.kind === "toggle" && <span className="ml-[2ch] w-[1ch] font-bold" style={{
        color: u.accent
      }}>{n ? h.arrowRight : " "}</span>}</span>;
  }
  function L({
    options: e,
    highlighted: l,
    onChoose: s
  }) {
    return <span className="absolute top-full left-[-3ch] z-10 flex flex-col" style={{
      background: u.surfaceDropdown
    }} role="listbox">{e.map((e, n) => {
        let r = n === l;
        return <span role="option" aria-selected={r} className="flex cursor-pointer pr-[3ch] pl-[1ch] hover:brightness-125" style={{
          background: r ? u.surfaceDropdownSelected : u.surfaceDropdown
        }} onClick={e => {
          e.stopPropagation();
          s(n);
        }} key={e}><span className="w-[2ch] font-bold" style={{
            color: u.accent
          }}>{r ? h.dropdownCaret : ""}</span><span className={(0, a.f)(r && "font-bold")} style={{
            color: r ? u.text : u.textSecondary
          }}>{e}</span></span>;
      })}</span>;
  }
  e.s(["ModelPickerPanel", 0, P, "default", 0, function ({
    className: e,
    compact: s = false
  }) {
    let r = (0, l.useRef)(null);
    let i = s ? 6 : 9;
    let d = s ? 0 : v;
    let [p, g] = (0, l.useState)(true);
    let [b, k] = (0, l.useState)(null);
    let [y, j] = (0, l.useState)(null);
    let [M, w] = (0, l.useState)("");
    let [$, T] = (0, l.useState)(d);
    let [E, F] = (0, l.useState)(x(d, null, i).offset);
    let [L, R] = (0, l.useState)(() => x(v, null).selection);
    let [H, I] = (0, l.useState)(() => x(v, null).efforts);
    let [A, D] = (0, l.useState)(null);
    let [_, O] = (0, l.useState)(false);
    let [G, B] = (0, l.useState)(0);
    let K = (0, l.useMemo)(() => C(M), [M]);
    let q = Math.max(0, K.indexOf($));
    let W = c[$];
    let U = L[W.name];
    let Y = H[W.name];
    let J = A === null ? null : W.controls[A];
    (0, l.useEffect)(() => {
      if (q < E) {
        F(q);
      } else if (q >= E + i) {
        F(q - i + 1);
      }
    }, [q, E, i]);
    let V = e => {
      T(e);
      D(null);
      O(false);
    };
    let z = e => {
      if (K.length === 0) {
        return;
      }
      let t = Math.min(K.length - 1, Math.max(0, q + e));
      V(K[t]);
    };
    let X = (e, t, l) => {
      R(s => {
        let a = [...s[e]];
        a[t] = l;
        return {
          ...s,
          [e]: a
        };
      });
    };
    let Q = (e, t) => {
      if (!e.effort || !K.includes($)) {
        return;
      }
      let l = e.effort.levels.length - 1;
      I(s => ({
        ...s,
        [e.name]: Math.min(l, Math.max(0, s[e.name] + t))
      }));
    };
    let Z = e => {
      D(e);
      let t = e === null ? null : W.controls[e];
      if (t?.kind === "list") {
        B(U[e]);
        O(true);
      } else {
        O(false);
      }
    };
    let ee = () => {
      j({
        index: $,
        values: [...U],
        effort: Y
      });
      k({
        name: W.name
      });
      g(false);
      w("");
      D(null);
      O(false);
    };
    let et = () => {
      if (y) {
        T(y.index);
      }
      g(true);
    };
    (0, l.useEffect)(() => {
      if (K.length > 0 && !K.includes($)) {
        T(K[0]);
      }
    }, [K, $]);
    let el = {
      selectRow: V,
      focusRowControl: (e, t) => {
        let l = c[e];
        T(e);
        if (A === t && l.controls[t].kind === "list") {
          O(e => !e);
        } else if (l.controls[t].kind === "toggle" && A === t) {
          X(l.name, t, (L[l.name][t] + 1) % 2);
        } else {
          D(t);
          if (l.controls[t].kind === "list") {
            B(L[l.name][t]);
            O(true);
          } else {
            O(false);
          }
        }
      },
      chooseOption: (e, t) => {
        X(W.name, e, t);
        O(false);
      },
      stepRowEffort: (e, t) => {
        T(e);
        D(null);
        O(false);
        Q(c[e], t);
      },
      clickStackedControl: e => {
        let t = W.controls[e];
        if (A === e && t.kind === "list") {
          O(e => !e);
        } else if (A === e && t.kind === "toggle") {
          let t;
          t = (U[e] + 1) % 2;
          X(W.name, e, t);
        } else {
          Z(e);
        }
      }
    };
    let es = y ? function (e, t, l) {
      let s = e.controls.findIndex(e => e === o);
      let a = s >= 0 && t[s] === 1 ? `${e.name} Fast` : e.name;
      if (e.name === "Fusion") {
        return {
          head: a,
          lead: N(e.controls[0], t[0]),
          sidekick: N(e.controls[1], t[1])
        };
      }
      let n = e.effort?.levels[l];
      return {
        head: n ? `${a} ${n}` : a
      };
    }(c[y.index], y.values, y.effort) : {
      head: "Claude Sonnet 5 Medium"
    };
    return <_Component4 className={(0, a.f)(e, s && "@container [&_.font-mono]:text-[clamp(9px,2.8cqw,12px)]")} decorative={false} bodyClassName="relative overflow-hidden px-3 py-3 sm:px-4"><div ref={r} role="application" aria-label="Interactive demo of the Devin CLI /model picker. Use the arrow keys, Tab, Enter and Escape." tabIndex={0} onKeyDown={e => {
        if (e.target instanceof HTMLButtonElement && (e.key === "Enter" || e.key === " ") || e.metaKey || e.ctrlKey || e.altKey) {
          return;
        }
        let t = () => {
          e.preventDefault();
          r.current?.focus();
        };
        if (!p) {
          if (e.key === "Tab") {
            return;
          }
          t();
          et();
          return;
        }
        switch (e.key) {
          case "ArrowDown":
            t();
            if (_ && J?.kind === "list") {
              B(e => Math.min(J.options.length - 1, e + 1));
            } else if (J?.kind === "list") {
              B(U[A]);
              O(true);
            } else {
              z(1);
            }
            return;
          case "ArrowUp":
            t();
            if (_ && J?.kind === "list") {
              B(e => Math.max(0, e - 1));
            } else {
              z(-1);
            }
            return;
          case "ArrowLeft":
          case "ArrowRight":
            {
              if (e.shiftKey) {
                return;
              }
              if (_) {
                e.preventDefault();
                return;
              }
              t();
              let l = e.key === "ArrowRight" ? 1 : -1;
              if (J === null) {
                Q(W, l);
              } else {
                let e;
                let t = J.options.length;
                e = (U[A] + l + t) % t;
                X(W.name, A, e);
              }
              return;
            }
          case "Tab":
            {
              if (s) {
                return;
              }
              let t = W.controls.length;
              let l = A === null ? 0 : A + 1;
              let a = l >= t && A !== null && !!W.effort;
              if (e.shiftKey || l >= t && !a) {
                D(null);
                O(false);
                return;
              }
              e.preventDefault();
              if (a) {
                Z(null);
              } else {
                Z(l);
              }
              return;
            }
          case "Enter":
            t();
            if (_ && J?.kind === "list") {
              X(W.name, A, G);
              O(false);
            } else if (K.length > 0) {
              ee();
            }
            return;
          case "Escape":
            t();
            if (!_) {
              g(false);
              k(null);
              w("");
              D(null);
            }
            O(false);
            return;
          case "Home":
          case "End":
            if (K.length > 0) {
              t();
              V(e.key === "Home" ? K[0] : K[K.length - 1]);
            }
            return;
          case "Backspace":
            t();
            w(e => e.slice(0, -1));
            return;
          default:
            if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
              t();
              w(t => (t + e.key).slice(0, 24));
              D(null);
              O(false);
            }
        }
      }} onClick={() => {
        r.current?.focus();
        if (!p) {
          et();
        }
      }} className={(0, a.f)("flex h-full flex-col whitespace-pre outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-border-accent-primary", s && "whitespace-normal")} style={{
        color: u.text
      }}>{b && !p && <div role="status" className="mb-3" style={{
          color: u.textMuted
        }}> <span style={{
            color: u.success
          }}>{h.check}</span> Model set to {b.name}</div>}{p ? <t.Fragment><div className="mb-3 flex"><span className="w-full px-1.5" style={{
              background: u.userMessage
            }}>{h.prompt} /model</span></div>{s ? <_Component3 state={{
            search: M,
            highlight: $,
            offset: E,
            efforts: H
          }} filtered={K} rows={i} actions={{
            selectRow: el.selectRow,
            moveHighlight: z,
            stepEffort: e => Q(W, e),
            confirm: ee
          }} /> : <P state={{
            search: M,
            highlight: $,
            offset: E,
            selection: L,
            efforts: H,
            focused: A,
            expanded: _,
            optionIndex: G,
            current: y
          }} actions={el} />}</t.Fragment> : <t.Fragment><div className="border-t" style={{
            borderColor: u.border
          }} /><div className="flex items-baseline gap-[1ch] py-2"><span>{h.prompt}</span><span style={{
              color: u.textMuted
            }}><S />{f}</span></div><div className="border-t" style={{
            borderColor: u.border
          }} /><div className="pt-1.5" style={{
            color: u.textMuted
          }}>{es.head}{"lead" in es && <t.Fragment> · <span style={{
                color: u.text
              }}>{es.lead}</span>{` ${h.arrowRight} ${es.sidekick}`}</t.Fragment>}</div><div className="mt-4" style={{
            color: u.textMuted
          }}>Press any key or click to open <span style={{
              color: u.textSecondary
            }}>/model</span> again</div></t.Fragment>}</div></_Component4>;
  }], 152106);
}, 526744, 730628, 788653, e => {
  var t = e.i(530903);
  let l = {
    className: t.default.className,
    style: {
      fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback'",
      fontStyle: "normal"
    }
  };
  if (t.default.variable != null) {
    l.variable = t.default.variable;
  }
  e.s(["f", 0, l], 730628);
  var s = e.i(770117);
  let a = {
    className: s.default.className,
    style: {
      fontFamily: "'skandia', 'skandia Fallback'"
    }
  };
  if (s.default.variable != null) {
    a.variable = s.default.variable;
  }
  var n = e.i(87832);
  let r = {
    className: n.default.className,
    style: {
      fontFamily: "'stkBureauSerif', 'stkBureauSerif Fallback'"
    }
  };
  if (n.default.variable != null) {
    r.variable = n.default.variable;
  }
  var i = e.i(467400);
  let o = {
    className: i.default.className,
    style: {
      fontFamily: "'geistMono', 'geistMono Fallback'"
    }
  };
  if (i.default.variable != null) {
    o.variable = i.default.variable;
  }
  var c = e.i(496045);
  let d = {
    className: c.default.className,
    style: {
      fontFamily: "'inter'"
    }
  };
  if (c.default.variable != null) {
    d.variable = c.default.variable;
  }
  var u = e.i(215292);
  let h = {
    className: u.default.className,
    style: {
      fontFamily: "'interLatinExt', 'interLatinExt Fallback'"
    }
  };
  if (u.default.variable != null) {
    h.variable = u.default.variable;
  }
  var f = e.i(380692);
  let p = {
    className: f.default.className,
    style: {
      fontFamily: "'ibmPlexMono', 'ibmPlexMono Fallback'"
    }
  };
  if (f.default.variable != null) {
    p.variable = f.default.variable;
  }
  var m = e.i(98389);
  let x = {
    className: m.default.className,
    style: {
      fontFamily: "'interArrow'"
    }
  };
  if (m.default.variable != null) {
    x.variable = m.default.variable;
  }
  e.s(["f", 0, x], 788653);
  e.s([], 526744);
}, 737806, e => {
  let t = (0, e.i(271645).createContext)({
    transformPagePoint: e => e,
    isStatic: false,
    reducedMotion: "never"
  });
  e.s(["f", 0, t]);
}, 676662, e => {
  var t = e.i(287022);
  var l = e.i(271645);
  var s = e.i(737806);
  e.s(["f", 0, function (e) {
    let a = (0, l.useRef)(0);
    let {
      isStatic: n
    } = (0, l.useContext)(s.f);
    (0, l.useEffect)(() => {
      if (n) {
        return;
      }
      let l = ({
        timestamp: t,
        delta: l
      }) => {
        a.current ||= t;
        e(t - a.current, l);
      };
      t.y.update(l, true);
      return () => (0, t.Y)(l);
    }, [e]);
  }]);
}, 633690, e => {
  var t = e.i(271645);
  var l = e.i(749652);
  let s = {
    some: 0,
    all: 1
  };
  e.s(["f", 0, function (e, {
    root: a,
    margin: n,
    amount: r,
    once: i = false,
    initial: o = false
  } = {}) {
    let [c, d] = (0, t.useState)(o);
    (0, t.useEffect)(() => {
      if (!e.current || i && c) {
        return;
      }
      let t = {
        root: a && a.current || undefined,
        margin: n,
        amount: r
      };
      return function (e, t, {
        root: a,
        margin: n,
        amount: r = "some"
      } = {}) {
        let i = (0, l.f)(e);
        let o = new WeakMap();
        let c = new IntersectionObserver(e => {
          e.forEach(e => {
            let l = o.get(e.target);
            if (!!l !== e.isIntersecting) {
              if (e.isIntersecting) {
                let l = t(e.target, e);
                if (typeof l == "function") {
                  o.set(e.target, l);
                } else {
                  c.unobserve(e.target);
                }
              } else if (typeof l == "function") {
                l(e);
                o.delete(e.target);
              }
            }
          });
        }, {
          root: a,
          rootMargin: n,
          threshold: typeof r == "number" ? r : s[r]
        });
        i.forEach(e => c.observe(e));
        return () => c.disconnect();
      }(e.current, () => {
        d(true);
        if (i) {
          return undefined;
        } else {
          return () => d(false);
        }
      }, t);
    }, [a, e, n, i, r]);
    return c;
  }], 633690);
}, 287022, 260830, 846791, 651571, e => {
  let t = e => e;
  e.s(["f", 0, t], 260830);
  let l = {};
  e.s(["f", 0, l], 846791);
  let s = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];
  function a(e, t) {
    let a = false;
    let n = true;
    let r = {
      delta: 0,
      timestamp: 0,
      isProcessing: false
    };
    let i = () => a = true;
    let o = s.reduce((e, t) => {
      e[t] = function (e) {
        let t = new Set();
        let l = new Set();
        let s = false;
        let a = false;
        let n = new WeakSet();
        let r = {
          delta: 0,
          timestamp: 0,
          isProcessing: false
        };
        function i(t) {
          if (n.has(t)) {
            o.schedule(t);
            e();
          }
          t(r);
        }
        let o = {
          schedule: (e, a = false, r = false) => {
            let i = r && s ? t : l;
            if (a) {
              n.add(e);
            }
            i.add(e);
            return e;
          },
          cancel: e => {
            l.delete(e);
            n.delete(e);
          },
          process: e => {
            r = e;
            if (s) {
              a = true;
              return;
            }
            s = true;
            let n = t;
            t = l;
            l = n;
            t.forEach(i);
            t.clear();
            s = false;
            if (a) {
              a = false;
              o.process(e);
            }
          }
        };
        return o;
      }(i);
      return e;
    }, {});
    let {
      setup: c,
      read: d,
      resolveKeyframes: u,
      preUpdate: h,
      update: f,
      preRender: p,
      render: m,
      postRender: x
    } = o;
    let g = () => {
      let s = l.useManualTiming;
      let i = s ? r.timestamp : performance.now();
      a = false;
      if (!s) {
        r.delta = n ? 1000 / 60 : Math.max(Math.min(i - r.timestamp, 40), 1);
      }
      r.timestamp = i;
      r.isProcessing = true;
      c.process(r);
      d.process(r);
      u.process(r);
      h.process(r);
      f.process(r);
      p.process(r);
      m.process(r);
      x.process(r);
      r.isProcessing = false;
      if (a && t) {
        n = false;
        e(g);
      }
    };
    return {
      schedule: s.reduce((t, l) => {
        let s = o[l];
        t[l] = (t, l = false, i = false) => {
          if (!a) {
            a = true;
            n = true;
            if (!r.isProcessing) {
              e(g);
            }
          }
          return s.schedule(t, l, i);
        };
        return t;
      }, {}),
      cancel: e => {
        for (let t = 0; t < s.length; t++) {
          o[s[t]].cancel(e);
        }
      },
      state: r,
      steps: o
    };
  }
  e.s(["f", 0, a], 651571);
  let {
    schedule: n,
    cancel: r,
    state: i,
    steps: o
  } = a(typeof requestAnimationFrame !== "undefined" ? requestAnimationFrame : t, true);
  e.s(["Y", 0, r, "y", 0, n, "I", 0, i, "q", 0, o], 287022);
}, 749652, e => {
  e.s(["f", 0, function (e, t, l) {
    if (e == null) {
      return [];
    }
    if (e instanceof EventTarget) {
      return [e];
    }
    if (typeof e == "string") {
      let s = document;
      if (t) {
        s = t.current;
      }
      let a = l?.[e] ?? s.querySelectorAll(e);
      if (a) {
        return Array.from(a);
      } else {
        return [];
      }
    }
    return Array.from(e).filter(e => e != null);
  }]);
}], 530903, e => {
  e.v({
    className: "YP9MLq_className",
    variable: "YP9MLq_variable"
  });
}, 467400, e => {
  e.v({
    className: "slOJHG_className",
    variable: "slOJHG_variable"
  });
}, 380692, e => {
  e.v({
    className: "_97K5q_className",
    variable: "_97K5q_variable"
  });
}, 496045, e => {
  e.v({
    className: "aTt_8G_className",
    variable: "aTt_8G_variable"
  });
}, 98389, e => {
  e.v({
    className: "_35trBq_className"
  });
}, 215292, e => {
  e.v({
    className: "_8HhRIa_className",
    variable: "_8HhRIa_variable"
  });
}, 770117, e => {
  e.v({
    className: "H0QB1W_className",
    variable: "H0QB1W_variable"
  });
}, 87832, e => {
  e.v({
    className: "j2AynW_className",
    variable: "j2AynW_variable"
  });
}]);