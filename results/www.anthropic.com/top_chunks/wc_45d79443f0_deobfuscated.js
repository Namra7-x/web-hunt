(globalThis.TURBOPACK ||= []).push([typeof document == "object" ? document.currentScript : undefined, (() => {
  "use strict";

  return [88653, a => {
    var b = a.i(843476);
    var c = a.i(271645);
    var d = a.i(231178);
    var e = a.i(947414);
    var f = a.i(674008);
    var g = a.i(821476);
    var h = a.i(772846);
    var i = c;
    var j = a.i(737806);
    function k(a, b) {
      if (typeof a == "function") {
        return a(b);
      }
      if (a != null) {
        a.current = b;
      }
    }
    class _Component extends i.Component {
      getSnapshotBeforeUpdate(a) {
        let b = this.props.childRef.current;
        if ((0, h.f)(b) && a.isPresent && !this.props.isPresent && this.props.pop !== false) {
          let a = b.offsetParent;
          let c = (0, h.f)(a) && a.offsetWidth || 0;
          let d = (0, h.f)(a) && a.offsetHeight || 0;
          let e = getComputedStyle(b);
          let f = this.props.sizeRef.current;
          f.height = parseFloat(e.height);
          f.width = parseFloat(e.width);
          f.top = b.offsetTop;
          f.left = b.offsetLeft;
          f.right = c - f.width - f.left;
          f.bottom = d - f.height - f.top;
          f.direction = e.direction;
        }
        return null;
      }
      componentDidUpdate() {}
      render() {
        return this.props.children;
      }
    }
    function _Component2({
      children: a,
      isPresent: d,
      anchorX: e,
      anchorY: f,
      root: g,
      pop: h
    }) {
      let n = (0, i.useId)();
      let o = (0, i.useRef)(null);
      let p = (0, i.useRef)({
        width: 0,
        height: 0,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        direction: "ltr"
      });
      let {
        nonce: q
      } = (0, i.useContext)(j.f);
      let r = function (...a) {
        return c.useCallback(function (...a) {
          return b => {
            let c = false;
            let d = a.map(a => {
              let d = k(a, b);
              if (!c && typeof d == "function") {
                c = true;
              }
              return d;
            });
            if (c) {
              return () => {
                for (let b = 0; b < d.length; b++) {
                  let c = d[b];
                  if (typeof c == "function") {
                    c();
                  } else {
                    k(a[b], null);
                  }
                }
              };
            }
          };
        }(...a), a);
      }(o, h !== false ? a.props?.ref ?? a?.ref : undefined);
      (0, i.useInsertionEffect)(() => {
        let {
          width: a,
          height: b,
          top: c,
          left: i,
          right: j,
          bottom: k,
          direction: l
        } = p.current;
        if (d || h === false || !o.current || !a || !b) {
          return;
        }
        let m = l === "rtl";
        let r = e === "left" ? m ? `right: ${j}` : `left: ${i}` : m ? `left: ${i}` : `right: ${j}`;
        let s = f === "bottom" ? `bottom: ${k}` : `top: ${c}`;
        o.current.dataset.motionPopId = n;
        let t = document.createElement("style");
        if (q) {
          t.nonce = q;
        }
        let u = g ?? document.head;
        u.appendChild(t);
        if (t.sheet) {
          t.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${a}px !important;
            height: ${b}px !important;
            ${r}px !important;
            ${s}px !important;
          }
        `);
        }
        return () => {
          o.current?.removeAttribute("data-motion-pop-id");
          if (u.contains(t)) {
            u.removeChild(t);
          }
        };
      }, [d]);
      return <_Component isPresent={d} childRef={o} sizeRef={p} pop={h}>{h === false ? a : i.cloneElement(a, {
          ref: r
        })}</_Component>;
    }
    let _Component3 = ({
      children: a,
      initial: d,
      isPresent: h,
      onExitComplete: i,
      custom: j,
      presenceAffectsLayout: k,
      mode: l,
      anchorX: n,
      anchorY: p,
      root: q
    }) => {
      let r = (0, e.f)(o);
      let s = (0, c.useId)();
      let t = (0, c.useRef)(h);
      let u = (0, c.useRef)(i);
      (0, f.f)(() => {
        t.current = h;
        u.current = i;
      });
      let v = true;
      let w = (0, c.useMemo)(() => {
        v = false;
        return {
          id: s,
          initial: d,
          isPresent: h,
          custom: j,
          onExitComplete: a => {
            r.set(a, true);
            for (let b of r.values()) {
              if (!b) {
                return;
              }
            }
            if (i) {
              i();
            }
          },
          register: a => {
            r.set(a, false);
            return () => {
              r.delete(a);
              if (!t.current && !r.size) {
                u.current?.();
              }
            };
          }
        };
      }, [h, r, i]);
      if (k && v) {
        w = {
          ...w
        };
      }
      (0, c.useMemo)(() => {
        r.forEach((a, b) => r.set(b, false));
      }, [h]);
      c.useEffect(() => {
        if (!h && !r.size && !!i) {
          i();
        }
      }, [h]);
      a = <_Component2 pop={l === "popLayout"} isPresent={h} anchorX={n} anchorY={p} root={q}>{a}</_Component2>;
      return <g.f.Provider value={w}>{a}</g.f.Provider>;
    };
    function o() {
      return new Map();
    }
    var p = a.i(464978);
    let q = a => a.key || "";
    function r(a) {
      let b = [];
      c.Children.forEach(a, a => {
        if ((0, c.isValidElement)(a)) {
          b.push(a);
        }
      });
      return b;
    }
    a.s(["f", 0, ({
      children: a,
      custom: g,
      initial: h = true,
      onExitComplete: i,
      presenceAffectsLayout: j = true,
      mode: k = "sync",
      propagate: l = false,
      anchorX: m = "left",
      anchorY: o = "top",
      root: s
    }) => {
      let [t, u] = (0, p.f)(l);
      let v = (0, c.useMemo)(() => r(a), [a]);
      let w = l && !t ? [] : v.map(q);
      let x = (0, c.useRef)(true);
      let y = (0, c.useRef)(v);
      let z = (0, e.f)(() => new Map());
      let A = (0, c.useRef)(new Set());
      let [B, C] = (0, c.useState)(v);
      let [D, E] = (0, c.useState)(v);
      (0, f.f)(() => {
        x.current = false;
        y.current = v;
        for (let a = 0; a < D.length; a++) {
          let b = q(D[a]);
          if (w.includes(b)) {
            z.delete(b);
            A.current.delete(b);
          } else if (z.get(b) !== true) {
            z.set(b, false);
          }
        }
      }, [D, w.length, w.join("-")]);
      let F = [];
      if (v !== B) {
        let a = [...v];
        for (let b = 0; b < D.length; b++) {
          let c = D[b];
          let d = q(c);
          if (!w.includes(d)) {
            a.splice(b, 0, c);
            F.push(c);
          }
        }
        if (k === "wait" && F.length) {
          a = F;
        }
        E(r(a));
        C(v);
        return null;
      }
      let {
        forceRender: G
      } = (0, c.useContext)(d.f);
      return <b.Fragment>{D.map(a => {
          let c = q(a);
          let d = (!l || !!t) && (v === D || w.includes(c));
          return <_Component3 isPresent={d} initial={(!x.current || !!h) && undefined} custom={g} presenceAffectsLayout={j} mode={k} root={s} onExitComplete={d ? undefined : () => {
            if (A.current.has(c) || !z.has(c)) {
              return;
            }
            A.current.add(c);
            z.set(c, true);
            let a = true;
            z.forEach(b => {
              if (!b) {
                a = false;
              }
            });
            if (a) {
              G?.();
              E(y.current);
              if (l) {
                u?.();
              }
              if (i) {
                i();
              }
            }
          }} anchorX={m} anchorY={o} key={c}>{a}</_Component3>;
        })}</b.Fragment>;
    }], 88653);
  }, 138544, 571164, a => {
    let b = {
      current: null
    };
    let c = {
      current: false
    };
    a.s(["E", 0, c, "d", 0, b], 571164);
    let d = typeof window !== "undefined";
    a.s(["f", 0, function () {
      c.current = true;
      if (d) {
        if (window.matchMedia) {
          let a = window.matchMedia("(prefers-reduced-motion)");
          let c = () => b.current = a.matches;
          a.addEventListener("change", c);
          c();
        } else {
          b.current = false;
        }
      }
    }], 138544);
  }, 795266, a => {
    var b = a.i(843476);
    a.s(["f", 0, ({
      className: a
    }) => <svg width="35" height="24" viewBox="0 0 35 24" fill="none" className={a}><path d="M-0.00143743 24L9.56656 -1.90735e-06H15.0546L24.6226 24H19.2626L17.3106 18.96H7.29456L5.34256 24H-0.00143743ZM9.02256 14.496H15.5826L12.3026 6.064L9.02256 14.496ZM29.0386 24L19.4706 -1.90735e-06H24.7186L34.2866 24H29.0386Z" fill="currentColor" /></svg>]);
  }, 116059, a => {
    var b = a.i(843476);
    var c = a.i(990972);
    a.s(["f", 0, a => <c.f {...a}><path d="M16.5 13C16.7761 13 17 13.2239 17 13.5V15.5C17 16.3284 16.3284 17 15.5 17H4.5C3.67157 17 3 16.3284 3 15.5V13.5C3 13.2239 3.22386 13 3.5 13C3.77614 13 4 13.2239 4 13.5V15.5C4 15.7761 4.22386 16 4.5 16H15.5C15.7761 16 16 15.7761 16 15.5V13.5C16 13.2239 16.2239 13 16.5 13ZM10 3C10.2761 3 10.5 3.22386 10.5 3.5V12.1855L13.626 8.66797C13.8094 8.46166 14.1256 8.44275 14.332 8.62598C14.5383 8.80936 14.5573 9.12563 14.374 9.33203L10.374 13.832L10.2949 13.9033C10.21 13.9654 10.107 14 10 14C9.85718 14 9.72086 13.9388 9.62598 13.832L5.62598 9.33203L5.56738 9.25C5.45079 9.04872 5.48735 8.78653 5.66797 8.62598C5.84854 8.46567 6.1127 8.46039 6.29883 8.59961L6.37402 8.66797L9.5 12.1855V3.5C9.5 3.22386 9.72386 3 10 3Z" /></c.f>]);
  }, 583005, a => {
    var b = a.i(843476);
    var c = a.i(990972);
    a.s(["f", 0, a => <c.f {...a}><path d="M14.5 2C14.7761 2 15 2.22386 15 2.5C15 2.77614 14.7761 3 14.5 3H13V5H14C16.2091 5 18 6.79086 18 9V13.5C18 14.3284 17.3284 15 16.5 15H10V17.5C10 17.7761 9.77614 18 9.5 18C9.22386 18 9 17.7761 9 17.5V15H3.5C3.44824 15 3.39709 14.9973 3.34668 14.9922C2.59028 14.9154 2 14.2767 2 13.5V9C2 6.79086 3.79086 5 6 5H12V2.5L12.0098 2.39941C12.0563 2.17145 12.2583 2 12.5 2H14.5ZM6 6C4.34315 6 3 7.34315 3 9V13.5C3 13.7761 3.22386 14 3.5 14H8.5C8.77614 14 9 13.7761 9 13.5V9C9 7.34315 7.65685 6 6 6ZM8.64453 6C9.47537 6.73296 10 7.80496 10 9V13.5C10 13.6755 9.96847 13.8435 9.91309 14H16.5C16.7761 14 17 13.7761 17 13.5V9C17 7.34315 15.6569 6 14 6H13V10.5C13 10.7761 12.7761 11 12.5 11C12.2239 11 12 10.7761 12 10.5V6H8.64453ZM7.5 12C7.77614 12 8 12.2239 8 12.5C8 12.7761 7.77614 13 7.5 13H4.5C4.22386 13 4 12.7761 4 12.5C4 12.2239 4.22386 12 4.5 12H7.5Z" /></c.f>]);
  }, 445805, a => {
    let b = "open-consent-banner";
    a.s(["E", 0, function (a) {
      let c = {
        opener: a?.currentTarget ?? null
      };
      window.dispatchEvent(new CustomEvent(b, {
        detail: c
      }));
    }, "G", 0, b]);
  }, 405425, a => {
    var b = a.i(843476);
    var c = a.i(343794);
    var d = a.i(536988);
    var e = a.i(835056);
    var f = a.i(994222);
    var g = a.i(758944);
    var h = a.i(826165);
    var i = a.i(789044);
    var j = a.i(298826);
    var k = a.i(962411);
    a.s(["f", 0, ({
      title: a,
      svgTitle: l,
      body: m,
      link: n,
      image: o,
      theme: p
    }) => <div className={(0, c.default)(i.default.FeaturedContainer, (0, h.T)(p ?? "slate-dark"), p && i.default.themed)}><div className={i.default.FeaturedContent}>{l ? <d.f className={i.default.SvgTitle} src={l.url} alt={a || ""} width={1076} height={246} /> : <k.f as="h3" level={3} font="serif" className={i.default.Title}>{a}</k.f>}<div className={i.default.BodyContainer}>{m && <j.f as="p" size={3} className={i.default.Body}>{m}</j.f>}{n && <e.AnchorButton href={(0, g.y)(n)} size="small" variant="secondary" icon={<f.f />} iconFormat="trailing" tracking={null}>{n.text || "Read more"}</e.AnchorButton>}</div></div>{o && <div className={i.default.CutoutImage}><d.f src={o.url} alt={o.description || a || ""} width={1120} height={634} sizes="(min-width: 1280px) 80vw, 100vw" /></div>}</div>]);
  }, 60162, a => {
    var b = a.i(843476);
    var c = a.i(190585);
    var d = a.i(536988);
    var e = a.i(781706);
    var f = a.i(343794);
    var g = a.i(395426);
    var h = a.i(428111);
    var i = a.i(4341);
    var j = a.i(990194);
    function k(a) {
      return j.default[a % j.default.length].url;
    }
    a.s(["D", 0, function ({
      width: a = 800,
      height: d = 800,
      className: g,
      sizes: i
    }) {
      return <c.U src={h.F} alt="" width={a} height={d} sizes={i} className={(0, f.default)(e.default.standaloneImage, g)} style={{
        objectFit: "cover"
      }} />;
    }, "P", 0, function ({
      image: a,
      width: c,
      height: h,
      className: j,
      withCrop: k = false,
      aspect: l,
      sizes: m
    }) {
      let n = k ? (0, g.U)(a) : undefined;
      let o = n ? a.hotspot.x : undefined;
      let {
        url: p,
        scale: q
      } = (0, i.f)(a, l, o);
      return <d.f src={p} alt={a.description || ""} width={c} height={h} sizes={m(q)} className={(0, f.default)(e.default.standaloneImage, j)} style={{
        objectFit: "cover",
        objectPosition: n
      }} />;
    }, "a", 0, function ({
      index: a,
      className: c,
      sizes: g
    }) {
      return <d.f src={k(a)} alt="" width={800} height={800} sizes={g} className={(0, f.default)(e.default.standaloneImage, c)} style={{
        objectFit: "cover"
      }} />;
    }, "i", 0, k]);
  }, 373841, a => {
    var b = a.i(843476);
    var c = a.i(271645);
    var d = a.i(537403);
    let e = (0, c.createContext)(null);
    a.s(["default", 0, function ({
      children: a
    }) {
      let [f, g] = (0, c.useState)(true);
      let [h, i] = (0, c.useState)(false);
      let [j, k] = (0, c.useState)(false);
      (0, c.useEffect)(() => {
        let a = () => {
          k(true);
          window.removeEventListener("scroll", a);
        };
        window.addEventListener("scroll", a, {
          passive: true
        });
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(() => k(true), {
            timeout: 2000
          });
        } else {
          setTimeout(() => k(true), 100);
        }
        return () => window.removeEventListener("scroll", a);
      }, []);
      (0, c.useEffect)(() => {
        let a = (0, d.N)(() => {
          let a = window.scrollY <= 15;
          g(b => b === a ? b : a);
        });
        window.addEventListener("scroll", a);
        return () => window.removeEventListener("scroll", a);
      }, []);
      (0, c.useEffect)(() => {
        if (!window.visualViewport) {
          return;
        }
        let a = (0, d.A)(() => {
          let a = window.visualViewport.width <= 870;
          i(b => b === a ? b : a);
        });
        window.visualViewport.addEventListener("resize", a);
        i(window.visualViewport.width <= 870);
        return () => window.visualViewport?.removeEventListener("resize", a);
      }, []);
      let l = (0, c.useMemo)(() => ({
        isScrollAtTop: f,
        isMobileSize: h,
        shouldLoadAnimation: j
      }), [f, h, j]);
      return <e.Provider value={l}>{a}</e.Provider>;
    }, "useLogoWordmarkState", 0, function () {
      let a = (0, c.useContext)(e);
      if (!a) {
        throw Error("useLogoWordmarkState must be used within a LogoWordmarkProvider");
      }
      return a;
    }]);
  }, 394738, a => {
    var b = a.i(843476);
    var c = a.i(271645);
    let d = (0, c.createContext)(null);
    let e = (0, c.createContext)(null);
    a.s(["default", 0, function ({
      children: a
    }) {
      let [f, g] = (0, c.useState)("");
      let h = (0, c.useRef)(null);
      let i = (0, c.useMemo)(() => ({
        value: f
      }), [f]);
      let j = (0, c.useMemo)(() => ({
        setValue: g,
        openOriginRef: h
      }), []);
      return <e.Provider value={j}><d.Provider value={i}>{a}</d.Provider></e.Provider>;
    }, "useSearchBoxActions", 0, function () {
      let a = (0, c.useContext)(e);
      if (!a) {
        throw Error("useSearchBoxActions must be used within a SearchBoxProvider");
      }
      return a;
    }, "useSearchBoxState", 0, function () {
      let a = (0, c.useContext)(d);
      if (!a) {
        throw Error("useSearchBoxState must be used within a SearchBoxProvider");
      }
      return a;
    }]);
  }, 25291, a => {
    var b = a.i(271645);
    var c = a.i(428111);
    var d = a.i(140002);
    a.s(["f", 0, function () {
      let [a, e] = (0, b.useState)();
      (0, b.useEffect)(() => {
        let a = (0, c.G)() ? null : new URLSearchParams(window.location.search).get("country");
        if (a) {
          e(a.toUpperCase());
          return;
        }
        let b = false;
        (0, d.f)().then(a => {
          if (!b) {
            e(a);
          }
        });
        return () => {
          b = true;
        };
      }, []);
      return a;
    }]);
  }, 645963, a => {
    var b = a.i(618566);
    a.i(221584);
    var c = a.i(823565);
    let d = new Map([...new Map([...c.L.map(({
      slug: a
    }) => [`/news/${a}`, `/news/category/${a}`]), ...c.P.flatMap(({
      slug: a,
      path: b
    }) => b ? [[b, `/research/team/${a}`]] : [])])].map(([a, b]) => [b, a]));
    var e = a.i(759426);
    a.s(["f", 0, function () {
      let a = (0, e.w)((0, b.usePathname)());
      return d.get(a.length > 1 && a.endsWith("/") ? a.slice(0, -1) : a) ?? a;
    }], 645963);
  }, 448404, a => {
    a.s(["f", 0, function (a) {
      let b = a.topic === "author" ? "author" : "topic";
      return `/search?${new URLSearchParams({
        [b]: a.name.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
      })}`;
    }]);
  }, 4341, a => {
    var b = a.i(244797);
    var c = a.i(292941);
    var d = a.i(191891);
    a.s(["f", 0, function ({
      url: a,
      width: e,
      height: f
    }, g, h = 0.5) {
      let i = (0, d.C)(e, f, g);
      if (i < 1.1 || typeof a != "string" || !(0, c.v)(a)) {
        return {
          url: a,
          scale: i
        };
      }
      let j = Math.round(f * g);
      let k = Math.round((e - j) * Math.min(Math.max(h, 0), 1));
      let l = (0, b.C)(a, {
        rect: `${k},0,${j},${f}`
      });
      if (l === a) {
        return {
          url: a,
          scale: i
        };
      } else {
        return {
          url: l,
          scale: 1
        };
      }
    }]);
  }, 537403, a => {
    a.s(["A", 0, function (a, b = 84) {
      let c;
      return function () {
        clearTimeout(c);
        c = setTimeout(a, b);
      };
    }, "N", 0, function (a, b = 67) {
      let c = null;
      return function () {
        if (!c) {
          c = setTimeout(() => {
            c = null;
            a();
          }, b);
          a();
        }
      };
    }]);
  }];
})(), 990194, (a, b, c) => {
  b.exports = [{
    _id: "image-105d9bbc7744153eb45473e80b4918a631c4111c-800x800-png",
    url: "https://assets.claude.com/105d9bbc7744153eb45473e80b4918a631c4111c.png"
  }, {
    _id: "image-16194f7cb602e45abc0c59bb09a5d2183e7629eb-800x800-png",
    url: "https://assets.claude.com/16194f7cb602e45abc0c59bb09a5d2183e7629eb.png"
  }, {
    _id: "image-16c346d44a310e746657cd16ea275a2da5efa719-800x800-png",
    url: "https://assets.claude.com/16c346d44a310e746657cd16ea275a2da5efa719.png"
  }, {
    _id: "image-1755639b93c7cec99475de59cb9802d0e13e6207-800x800-png",
    url: "https://assets.claude.com/1755639b93c7cec99475de59cb9802d0e13e6207.png"
  }, {
    _id: "image-18636e2f18982e3166a613b3f028e27b196bfe2f-800x800-png",
    url: "https://assets.claude.com/18636e2f18982e3166a613b3f028e27b196bfe2f.png"
  }, {
    _id: "image-1879aff529b423d8e3a8a29640a64f5d63a42504-800x800-png",
    url: "https://assets.claude.com/1879aff529b423d8e3a8a29640a64f5d63a42504.png"
  }, {
    _id: "image-1b4d87d01867d24567662c6b34f53768edb54e79-800x800-png",
    url: "https://assets.claude.com/1b4d87d01867d24567662c6b34f53768edb54e79.png"
  }, {
    _id: "image-1d9f3784dcadcfc2cec58f73b98e2a91e8431974-800x800-png",
    url: "https://assets.claude.com/1d9f3784dcadcfc2cec58f73b98e2a91e8431974.png"
  }, {
    _id: "image-1e83e15306efe0db8aba4930fc8ade41708bc4fb-800x800-png",
    url: "https://assets.claude.com/1e83e15306efe0db8aba4930fc8ade41708bc4fb.png"
  }, {
    _id: "image-1fa2a6b1f751ee99b8e6ae3fe8a28066958090ac-800x800-png",
    url: "https://assets.claude.com/1fa2a6b1f751ee99b8e6ae3fe8a28066958090ac.png"
  }, {
    _id: "image-5b29ba5e54f5aa5e4687e1962b9f883b78cd2bad-800x800-png",
    url: "https://assets.claude.com/5b29ba5e54f5aa5e4687e1962b9f883b78cd2bad.png"
  }, {
    _id: "image-22cbf6e6a60f409ce7ba42ca3c1b0d2b875c29ef-800x800-png",
    url: "https://assets.claude.com/22cbf6e6a60f409ce7ba42ca3c1b0d2b875c29ef.png"
  }, {
    _id: "image-244796357e806e5422a99ba2791eca7cff8484b4-800x800-png",
    url: "https://assets.claude.com/244796357e806e5422a99ba2791eca7cff8484b4.png"
  }, {
    _id: "image-25078a03b6fec09114fe384c185cbd8b8b4a6dc5-800x800-png",
    url: "https://assets.claude.com/25078a03b6fec09114fe384c185cbd8b8b4a6dc5.png"
  }, {
    _id: "image-2bb9489fe8338640c332a178265e3213b046f7ad-800x800-png",
    url: "https://assets.claude.com/2bb9489fe8338640c332a178265e3213b046f7ad.png"
  }, {
    _id: "image-312756b41a8c74380ca7d338d57ead6a4af39fe8-800x800-png",
    url: "https://assets.claude.com/312756b41a8c74380ca7d338d57ead6a4af39fe8.png"
  }, {
    _id: "image-3bc2c78f44fc0a380aba1e469563458276cd9082-800x800-png",
    url: "https://assets.claude.com/3bc2c78f44fc0a380aba1e469563458276cd9082.png"
  }, {
    _id: "image-420617a362d34a2b76d4ff72fe7ffe49ab7dd71c-800x800-png",
    url: "https://assets.claude.com/420617a362d34a2b76d4ff72fe7ffe49ab7dd71c.png"
  }, {
    _id: "image-4341f1fad08094ae2761940bd1ee80bdf4d5ccfa-800x800-png",
    url: "https://assets.claude.com/4341f1fad08094ae2761940bd1ee80bdf4d5ccfa.png"
  }, {
    _id: "image-45edbf55189e62f68351df3f6dcd1c0829448dbd-800x800-png",
    url: "https://assets.claude.com/45edbf55189e62f68351df3f6dcd1c0829448dbd.png"
  }, {
    _id: "image-470908565b0e036593a38a71f2c8b96f9ed94d2a-800x800-png",
    url: "https://assets.claude.com/470908565b0e036593a38a71f2c8b96f9ed94d2a.png"
  }, {
    _id: "image-487c971eb7245643e58d7b8f92b550d2f6b534e1-800x800-png",
    url: "https://assets.claude.com/487c971eb7245643e58d7b8f92b550d2f6b534e1.png"
  }, {
    _id: "image-4a3ca3038520d9aae9e3ca2e826aacae1c1dae18-800x800-png",
    url: "https://assets.claude.com/4a3ca3038520d9aae9e3ca2e826aacae1c1dae18.png"
  }, {
    _id: "image-4c430ca96a313deff31b1666e7805aa5cdea2026-800x800-png",
    url: "https://assets.claude.com/4c430ca96a313deff31b1666e7805aa5cdea2026.png"
  }, {
    _id: "image-588d935677dc7c276cfa9fa2e852858291d6cf6d-800x800-png",
    url: "https://assets.claude.com/588d935677dc7c276cfa9fa2e852858291d6cf6d.png"
  }, {
    _id: "image-5a5d5ecec6b0caceca6d60aa68e53d13baa3661b-800x800-png",
    url: "https://assets.claude.com/5a5d5ecec6b0caceca6d60aa68e53d13baa3661b.png"
  }, {
    _id: "image-5b016719ce49d7dabd17aa4afb49736acb803295-800x800-png",
    url: "https://assets.claude.com/5b016719ce49d7dabd17aa4afb49736acb803295.png"
  }, {
    _id: "image-5b47e9983e0a8324910529eca34416b44f8e86ff-800x800-png",
    url: "https://assets.claude.com/5b47e9983e0a8324910529eca34416b44f8e86ff.png"
  }, {
    _id: "image-5b511bd5c3fc859d4bc21ed3835330b7ce4c01c8-800x800-png",
    url: "https://assets.claude.com/5b511bd5c3fc859d4bc21ed3835330b7ce4c01c8.png"
  }, {
    _id: "image-5c6b7251c125484caf71c658b18862e592754d01-800x800-png",
    url: "https://assets.claude.com/5c6b7251c125484caf71c658b18862e592754d01.png"
  }, {
    _id: "image-60015c11cef83d9f04dd93896825978354335ec7-800x800-png",
    url: "https://assets.claude.com/60015c11cef83d9f04dd93896825978354335ec7.png"
  }, {
    _id: "image-65cb884022f998550bb4017dd0f4d2c2ae414402-800x800-png",
    url: "https://assets.claude.com/65cb884022f998550bb4017dd0f4d2c2ae414402.png"
  }, {
    _id: "image-6851f50fb132b71cee8bbc352859e8f731ed992d-800x800-png",
    url: "https://assets.claude.com/6851f50fb132b71cee8bbc352859e8f731ed992d.png"
  }, {
    _id: "image-69ea92f773edb9a7b39d243bf41af4c0178e6de4-800x800-png",
    url: "https://assets.claude.com/69ea92f773edb9a7b39d243bf41af4c0178e6de4.png"
  }, {
    _id: "image-6b6512d106c05e3bb5c7f014b3595106c75bfc1a-800x800-png",
    url: "https://assets.claude.com/6b6512d106c05e3bb5c7f014b3595106c75bfc1a.png"
  }, {
    _id: "image-6c730c10915cbae621b487dc465c4c37787ab141-800x800-png",
    url: "https://assets.claude.com/6c730c10915cbae621b487dc465c4c37787ab141.png"
  }, {
    _id: "image-6e3c370dc8a269c70384ed7a9791538f12a8cacd-800x800-png",
    url: "https://assets.claude.com/6e3c370dc8a269c70384ed7a9791538f12a8cacd.png"
  }, {
    _id: "image-71eaa37a560edb346089de2b26e1723c1b6cec31-800x800-png",
    url: "https://assets.claude.com/71eaa37a560edb346089de2b26e1723c1b6cec31.png"
  }, {
    _id: "image-71efa79ddd27c63874686cf809aa4f59a9e82ce8-800x800-png",
    url: "https://assets.claude.com/71efa79ddd27c63874686cf809aa4f59a9e82ce8.png"
  }, {
    _id: "image-718a8c06311eaf288b04223c85356f83fe4034d5-800x800-png",
    url: "https://assets.claude.com/718a8c06311eaf288b04223c85356f83fe4034d5.png"
  }, {
    _id: "image-7c0c0f27ed5a664854a2bb2d12e8cbbe3083c54e-800x800-png",
    url: "https://assets.claude.com/7c0c0f27ed5a664854a2bb2d12e8cbbe3083c54e.png"
  }, {
    _id: "image-809a2ecf2eff3cf45888c1887c5b94ef9cd558a5-800x800-png",
    url: "https://assets.claude.com/809a2ecf2eff3cf45888c1887c5b94ef9cd558a5.png"
  }, {
    _id: "image-82b25afc87b589e618559f3774b74d5813a058db-800x800-png",
    url: "https://assets.claude.com/82b25afc87b589e618559f3774b74d5813a058db.png"
  }, {
    _id: "image-865e5a41122a41540502be2377175be340eadaff-800x800-png",
    url: "https://assets.claude.com/865e5a41122a41540502be2377175be340eadaff.png"
  }, {
    _id: "image-86abd79b7e4a6d759958f6320cd340fcfcdfcf91-800x800-png",
    url: "https://assets.claude.com/86abd79b7e4a6d759958f6320cd340fcfcdfcf91.png"
  }, {
    _id: "image-8a6138ea3156dba7bd5936fb84764f58d0db3626-800x800-png",
    url: "https://assets.claude.com/8a6138ea3156dba7bd5936fb84764f58d0db3626.png"
  }, {
    _id: "image-8e52b3662bcb4344d74de2f2e396ede3ec371aa1-800x800-png",
    url: "https://assets.claude.com/8e52b3662bcb4344d74de2f2e396ede3ec371aa1.png"
  }, {
    _id: "image-92f4c0149a5ac6c8e40b150bc366ca3f88c5a05d-800x800-png",
    url: "https://assets.claude.com/92f4c0149a5ac6c8e40b150bc366ca3f88c5a05d.png"
  }, {
    _id: "image-94dada8f799ec615682de9c67c7e0dedcdbaca6d-800x800-png",
    url: "https://assets.claude.com/94dada8f799ec615682de9c67c7e0dedcdbaca6d.png"
  }, {
    _id: "image-97a82668b2b3cf6b51be675113c0f293ab1e80a4-800x800-png",
    url: "https://assets.claude.com/97a82668b2b3cf6b51be675113c0f293ab1e80a4.png"
  }, {
    _id: "image-98023b3977d250c6d470f6fd7d5520e4014f2bd2-800x800-png",
    url: "https://assets.claude.com/98023b3977d250c6d470f6fd7d5520e4014f2bd2.png"
  }, {
    _id: "image-9918584c3a7eac597a17a94d686baf04d989541a-800x800-png",
    url: "https://assets.claude.com/9918584c3a7eac597a17a94d686baf04d989541a.png"
  }, {
    _id: "image-998cba92860347b68001962bbda11474f10d7689-800x800-png",
    url: "https://assets.claude.com/998cba92860347b68001962bbda11474f10d7689.png"
  }, {
    _id: "image-9a2b59064c26728a39377ca869a776ca1f10ea69-800x800-png",
    url: "https://assets.claude.com/9a2b59064c26728a39377ca869a776ca1f10ea69.png"
  }, {
    _id: "image-9af026c0f6b4cc0b664b01e4cff9672e916273dd-800x800-png",
    url: "https://assets.claude.com/9af026c0f6b4cc0b664b01e4cff9672e916273dd.png"
  }, {
    _id: "image-a056acf045cdc480f51393f80340bbf16d8e66e1-800x800-png",
    url: "https://assets.claude.com/a056acf045cdc480f51393f80340bbf16d8e66e1.png"
  }, {
    _id: "image-a1b00af5a60355504216537cc9e86d2ec159ab1a-800x800-png",
    url: "https://assets.claude.com/a1b00af5a60355504216537cc9e86d2ec159ab1a.png"
  }, {
    _id: "image-a1e1e55626a5df92667a15fd3e04ea2eafe2ed85-800x800-png",
    url: "https://assets.claude.com/a1e1e55626a5df92667a15fd3e04ea2eafe2ed85.png"
  }, {
    _id: "image-a8aba081e44af793a7f6a00c7c5cad54363e7480-800x800-png",
    url: "https://assets.claude.com/a8aba081e44af793a7f6a00c7c5cad54363e7480.png"
  }, {
    _id: "image-aaaba2639bf5c31f8cdd30ef75bdf152d34c1e72-800x800-png",
    url: "https://assets.claude.com/aaaba2639bf5c31f8cdd30ef75bdf152d34c1e72.png"
  }, {
    _id: "image-ac01a0965d9b5757d11c79be031fe0ea2a646f9d-800x800-png",
    url: "https://assets.claude.com/ac01a0965d9b5757d11c79be031fe0ea2a646f9d.png"
  }, {
    _id: "image-b5b889aad4152ab663325047f04391a204e3c3d8-800x800-png",
    url: "https://assets.claude.com/b5b889aad4152ab663325047f04391a204e3c3d8.png"
  }, {
    _id: "image-b8a11157acf310f19dd5b02269f08ef431520c26-800x800-png",
    url: "https://assets.claude.com/b8a11157acf310f19dd5b02269f08ef431520c26.png"
  }, {
    _id: "image-b8eb2dd49ee7c02d4597309672080e8f14284f1f-800x800-png",
    url: "https://assets.claude.com/b8eb2dd49ee7c02d4597309672080e8f14284f1f.png"
  }, {
    _id: "image-b9c876eacdad1257369cc4f836f171c3527c94da-800x800-png",
    url: "https://assets.claude.com/b9c876eacdad1257369cc4f836f171c3527c94da.png"
  }, {
    _id: "image-ba2d8ca17924c2e5f413907826c8a89295cf58cc-800x800-png",
    url: "https://assets.claude.com/ba2d8ca17924c2e5f413907826c8a89295cf58cc.png"
  }, {
    _id: "image-c4b2f78de37c4caaa0867a0bbb7fb0069d1ae7fc-800x800-png",
    url: "https://assets.claude.com/c4b2f78de37c4caaa0867a0bbb7fb0069d1ae7fc.png"
  }, {
    _id: "image-c5415000bdd385809a5d7cdce3dad2e588b1239c-800x800-png",
    url: "https://assets.claude.com/c5415000bdd385809a5d7cdce3dad2e588b1239c.png"
  }, {
    _id: "image-c9b5a62c309bb22d0338229fe3ef0f7d2a01e6fa-800x800-png",
    url: "https://assets.claude.com/c9b5a62c309bb22d0338229fe3ef0f7d2a01e6fa.png"
  }, {
    _id: "image-ca1643500a987ffadc93f9d4e292837163046573-800x800-png",
    url: "https://assets.claude.com/ca1643500a987ffadc93f9d4e292837163046573.png"
  }, {
    _id: "image-cd52c468e96053e5b109971b121a80af2c73869d-800x800-png",
    url: "https://assets.claude.com/cd52c468e96053e5b109971b121a80af2c73869d.png"
  }, {
    _id: "image-ce6e74add381b86cad7358bf6ec3e7df4f81c6d5-800x800-png",
    url: "https://assets.claude.com/ce6e74add381b86cad7358bf6ec3e7df4f81c6d5.png"
  }, {
    _id: "image-d2a3339662150f1bb282295a9a853b94cd533799-800x800-png",
    url: "https://assets.claude.com/d2a3339662150f1bb282295a9a853b94cd533799.png"
  }, {
    _id: "image-d40bf2bccbad3da7952009b51686104f06b9a9e3-800x800-png",
    url: "https://assets.claude.com/d40bf2bccbad3da7952009b51686104f06b9a9e3.png"
  }, {
    _id: "image-d68ede8a2a66b5bdd63ab3f33ad26a5b3e405827-800x800-png",
    url: "https://assets.claude.com/d68ede8a2a66b5bdd63ab3f33ad26a5b3e405827.png"
  }, {
    _id: "image-d7e6680f0d0cd50fc415f127291f71700aa789cf-800x800-png",
    url: "https://assets.claude.com/d7e6680f0d0cd50fc415f127291f71700aa789cf.png"
  }, {
    _id: "image-d88cf92c1b7ce6b8ec815aee44609286f6c02f14-800x800-png",
    url: "https://assets.claude.com/d88cf92c1b7ce6b8ec815aee44609286f6c02f14.png"
  }, {
    _id: "image-d9840501b357d46c899b0a3876a42a1475997344-800x800-png",
    url: "https://assets.claude.com/d9840501b357d46c899b0a3876a42a1475997344.png"
  }, {
    _id: "image-db63bc697c3d87390cb272b711c1be3d41eca064-800x800-png",
    url: "https://assets.claude.com/db63bc697c3d87390cb272b711c1be3d41eca064.png"
  }, {
    _id: "image-dd07264ff24858dcefa5882aee439f3337d2163c-800x800-png",
    url: "https://assets.claude.com/dd07264ff24858dcefa5882aee439f3337d2163c.png"
  }, {
    _id: "image-e26de28427fef398a0c5b6b688e3003732a87f2b-800x800-png",
    url: "https://assets.claude.com/e26de28427fef398a0c5b6b688e3003732a87f2b.png"
  }, {
    _id: "image-e42747bae44269fa320a49c44e1a95820e6c1351-800x800-png",
    url: "https://assets.claude.com/e42747bae44269fa320a49c44e1a95820e6c1351.png"
  }, {
    _id: "image-ea4ee9a38b85cdab4210236dab9e0e2c12be5a8f-800x800-png",
    url: "https://assets.claude.com/ea4ee9a38b85cdab4210236dab9e0e2c12be5a8f.png"
  }, {
    _id: "image-ebc8e284cfae17e42c56e838581a7df145fc27bc-800x800-png",
    url: "https://assets.claude.com/ebc8e284cfae17e42c56e838581a7df145fc27bc.png"
  }, {
    _id: "image-ec35f6e84cedc0ef59c327072983f20d39a5e79e-800x800-png",
    url: "https://assets.claude.com/ec35f6e84cedc0ef59c327072983f20d39a5e79e.png"
  }, {
    _id: "image-f38fcd5fe3c1927a225f68ab424db0a9f96cbf38-800x800-png",
    url: "https://assets.claude.com/f38fcd5fe3c1927a225f68ab424db0a9f96cbf38.png"
  }, {
    _id: "image-f4c3c974ef0e843bee7c63dc82fcb0d4a3807472-800x800-png",
    url: "https://assets.claude.com/f4c3c974ef0e843bee7c63dc82fcb0d4a3807472.png"
  }, {
    _id: "image-f64c07fced60726eefbdd6a1b7974a360942f91d-800x800-png",
    url: "https://assets.claude.com/f64c07fced60726eefbdd6a1b7974a360942f91d.png"
  }, {
    _id: "image-f6a9c07206719c43eb200d75744677fdde97dec8-800x800-png",
    url: "https://assets.claude.com/f6a9c07206719c43eb200d75744677fdde97dec8.png"
  }, {
    _id: "image-f7b915939a20e4434ccbb3a56b99803076ffb2a1-800x800-png",
    url: "https://assets.claude.com/f7b915939a20e4434ccbb3a56b99803076ffb2a1.png"
  }, {
    _id: "image-f96cb5aa486393bf90918d60510f6dde696928d3-800x800-png",
    url: "https://assets.claude.com/f96cb5aa486393bf90918d60510f6dde696928d3.png"
  }, {
    _id: "image-f9cd0f720b30cb3fa7f4b4fcb78bf8d4613d06af-800x800-png",
    url: "https://assets.claude.com/f9cd0f720b30cb3fa7f4b4fcb78bf8d4613d06af.png"
  }, {
    _id: "image-fae51d918864300bee302002c07459d947e810c9-800x800-png",
    url: "https://assets.claude.com/fae51d918864300bee302002c07459d947e810c9.png"
  }, {
    _id: "image-fd55c38287dbc14d178a9fe9945159bb9a90dbbd-800x800-png",
    url: "https://assets.claude.com/fd55c38287dbc14d178a9fe9945159bb9a90dbbd.png"
  }, {
    _id: "image-ff53ffa57117466680b2b4c552d55d8db6e7c37e-800x800-png",
    url: "https://assets.claude.com/ff53ffa57117466680b2b4c552d55d8db6e7c37e.png"
  }, {
    _id: "image-ffd6ad61b6cef7c74373f550ebd0799b1c765bb1-800x800-png",
    url: "https://assets.claude.com/ffd6ad61b6cef7c74373f550ebd0799b1c765bb1.png"
  }];
}, 789044, a => {
  a.v({
    Body: "vsbb7q_Body",
    BodyContainer: "vsbb7q_BodyContainer",
    CutoutImage: "vsbb7q_CutoutImage",
    FeaturedContainer: "vsbb7q_FeaturedContainer",
    FeaturedContent: "vsbb7q_FeaturedContent",
    SvgTitle: "vsbb7q_SvgTitle",
    Title: "vsbb7q_Title",
    themed: "vsbb7q_themed"
  });
}, 781706, a => {
  a.v({
    illustration: "d0xnfG_illustration",
    illustrationImage: "d0xnfG_illustrationImage",
    standaloneImage: "d0xnfG_standaloneImage"
  });
}]);