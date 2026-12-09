(globalThis.TURBOPACK ||= []).push([typeof document == "object" ? document.currentScript : undefined, (() => {
  "use strict";

  return [522016, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    var d = {
      default: function () {
        return r;
      },
      useLinkStatus: function () {
        return t;
      }
    };
    for (var e in d) {
      Object.defineProperty(c, e, {
        enumerable: true,
        get: d[e]
      });
    }
    let f = a.r(190809);
    let g = a.r(843476);
    let h = f._(a.r(271645));
    let i = a.r(195057);
    let j = a.r(8372);
    let k = a.r(818581);
    let l = a.r(718967);
    let m = a.r(405550);
    let n = a.r(388540);
    let o = a.r(91949);
    let p = a.r(573668);
    let q = a.r(509396);
    function r(b) {
      var c;
      let d;
      let e;
      let f;
      let r;
      let [t, u] = (0, h.useOptimistic)(o.IDLE_LINK_STATUS);
      let v = (0, h.useRef)(null);
      let {
        href: w,
        as: x,
        children: y,
        prefetch: z = null,
        passHref: A,
        replace: B,
        shallow: C,
        scroll: D,
        onClick: E,
        onMouseEnter: F,
        onTouchStart: G,
        legacyBehavior: H = false,
        onNavigate: I,
        transitionTypes: J,
        ref: K,
        unstable_dynamicOnHover: L,
        ...M
      } = b;
      d = y;
      if (H && (typeof d == "string" || typeof d == "number")) {
        d = <a>{d}</a>;
      }
      let N = h.default.useContext(j.AppRouterContext);
      let O = z !== false;
      switch (z) {
        case true:
        case "prefetch":
          e = q.AppStage.Prefetch;
          break;
        case "navigation":
          e = q.AppStage.Navigation;
          break;
        default:
          e = q.AppStage.Shell;
      }
      let P = typeof (c = x || w) == "string" ? c : (0, i.formatUrl)(c);
      if (H) {
        if (d?.$$typeof === Symbol.for("react.lazy")) {
          throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");
        }
        f = h.default.Children.only(d);
      }
      let Q = H ? f && typeof f == "object" && f.ref : K;
      let R;
      let S = h.default.useCallback(a => {
        if (N !== null) {
          v.current = (0, o.mountLinkInstance)(a, P, N, e, O, u, R);
        }
        return () => {
          if (v.current) {
            (0, o.unmountLinkForCurrentNavigation)(v.current);
            v.current = null;
          }
          (0, o.unmountPrefetchableInstance)(a);
        };
      }, [O, P, N, e, u, R]);
      let T = {
        ref: (0, k.useMergedRef)(S, Q),
        onClick(b) {
          if (!H && typeof E == "function") {
            E(b);
          }
          if (H && f.props && typeof f.props.onClick == "function") {
            f.props.onClick(b);
          }
          if (!!N && !b.defaultPrevented) {
            (function (b, c, d, e, f, g, h, i = "none") {
              if (typeof window !== "undefined") {
                let j;
                let {
                  nodeName: k
                } = b.currentTarget;
                if (k.toUpperCase() === "A" && ((j = b.currentTarget.getAttribute("target")) && j !== "_self" || b.metaKey || b.ctrlKey || b.shiftKey || b.altKey || b.nativeEvent && b.nativeEvent.which === 2) || b.currentTarget.hasAttribute("download")) {
                  return;
                }
                if (!(0, p.isLocalURL)(c)) {
                  if (e) {
                    b.preventDefault();
                    location.replace(c);
                  }
                  return;
                }
                b.preventDefault();
                if (g) {
                  let a = false;
                  g({
                    preventDefault: () => {
                      a = true;
                    }
                  });
                  if (a) {
                    return;
                  }
                }
                let {
                  navigate: l
                } = a.r(132916);
                l(c, e ? "replace" : "push", f === false ? n.ScrollBehavior.NoScroll : n.ScrollBehavior.Default, d.current, h, i);
              }
            })(b, P, v, B, D, I, J, z === false ? "none" : z === true || z === "prefetch" || z === "navigation" ? "full" : "auto");
          }
        },
        onMouseEnter(a) {
          if (!H && typeof F == "function") {
            F(a);
          }
          if (H && f.props && typeof f.props.onMouseEnter == "function") {
            f.props.onMouseEnter(a);
          }
          if (N && O) {
            (0, o.onNavigationIntent)(a.currentTarget, L === true);
          }
        },
        onTouchStart: function (a) {
          if (!H && typeof G == "function") {
            G(a);
          }
          if (H && f.props && typeof f.props.onTouchStart == "function") {
            f.props.onTouchStart(a);
          }
          if (N && O) {
            (0, o.onNavigationIntent)(a.currentTarget, L === true);
          }
        }
      };
      if ((0, l.isAbsoluteUrl)(P)) {
        T.href = P;
      } else if (!H || !!A || f.type === "a" && !("href" in f.props)) {
        T.href = (0, m.addBasePath)(P);
      }
      r = H ? h.default.cloneElement(f, T) : <a {...M} {...T}>{d}</a>;
      return <s.Provider value={t}>{r}</s.Provider>;
    }
    let s = (0, h.createContext)(o.IDLE_LINK_STATUS);
    let t = () => (0, h.useContext)(s);
    if ((typeof c.default == "function" || typeof c.default == "object" && c.default !== null) && c.default.__esModule === undefined) {
      Object.defineProperty(c.default, "__esModule", {
        value: true
      });
      Object.assign(c.default, c);
      b.exports = c.default;
    }
  }, 605500, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "Image", {
      enumerable: true,
      get: function () {
        return t;
      }
    });
    let d = a.r(555682);
    let e = a.r(190809);
    let f = a.r(843476);
    let g = e._(a.r(271645));
    let h = d._(a.r(174080));
    let i = d._(a.r(325633));
    let j = a.r(908927);
    let k = a.r(65856);
    let l = a.r(49381);
    let m = d._(a.r(1948));
    let n = a.r(818581);
    function o(a, b, c, d, e, f, g) {
      let h = a?.src;
      if (a && a["data-loaded-src"] !== h) {
        a["data-loaded-src"] = h;
        ("decode" in a ? a.decode() : Promise.resolve()).catch(() => {}).then(() => {
          if (a.parentElement && a.isConnected) {
            if (b !== "empty") {
              e(true);
            }
            if (c?.current) {
              let b = new Event("load");
              Object.defineProperty(b, "target", {
                writable: false,
                value: a
              });
              let d = false;
              let e = false;
              c.current({
                ...b,
                nativeEvent: b,
                currentTarget: a,
                target: a,
                isDefaultPrevented: () => d,
                isPropagationStopped: () => e,
                persist: () => {},
                preventDefault: () => {
                  d = true;
                  b.preventDefault();
                },
                stopPropagation: () => {
                  e = true;
                  b.stopPropagation();
                }
              });
            }
            if (d?.current) {
              d.current(a);
            }
          }
        });
      }
    }
    function p(a) {
      if (g.use) {
        return {
          fetchPriority: a
        };
      } else {
        return {
          fetchpriority: a
        };
      }
    }
    if (typeof window === "undefined") {
      globalThis.__NEXT_IMAGE_IMPORTED = true;
    }
    let q = typeof window === "undefined" ? g.useEffect : g.useLayoutEffect;
    let _Component = (0, g.forwardRef)(({
      src: a,
      srcSet: b,
      sizes: c,
      height: d,
      width: e,
      decoding: h,
      className: i,
      style: j,
      fetchPriority: k,
      placeholder: l,
      loading: m,
      unoptimized: r,
      fill: s,
      onLoadRef: t,
      onLoadingCompleteRef: u,
      setBlurComplete: v,
      setShowAltText: w,
      sizesInput: x,
      onLoad: y,
      onError: z,
      ...A
    }, B) => {
      let C = (0, g.useRef)(false);
      let D = (0, g.useRef)(null);
      q(() => {
        let {
          current: a
        } = C;
        let {
          current: b
        } = D;
        if (!a && b !== null) {
          if (z) {
            b.src = b.src;
          }
          if (b.complete) {
            o(b, l, t, u, v, r, x);
          }
          C.current = true;
        }
      }, [a, l, t, u, z, r, x]);
      let E = (0, n.useMergedRef)(B, D);
      return <img {...A} {...p(k)} loading={m} width={e} height={d} decoding={h} data-nimg={s ? "fill" : "1"} className={i} style={j} sizes={c} srcSet={b} src={a} ref={E} onLoad={a => {
        o(a.currentTarget, l, t, u, v, r, x);
      }} onError={a => {
        w(true);
        if (l !== "empty") {
          v(true);
        }
        if (z) {
          z(a);
        }
      }} />;
    });
    function _Component2({
      isAppRouter: a,
      imgAttributes: b
    }) {
      let c = {
        as: "image",
        imageSrcSet: b.srcSet,
        imageSizes: b.sizes,
        crossOrigin: b.crossOrigin,
        referrerPolicy: b.referrerPolicy,
        ...p(b.fetchPriority)
      };
      if (a && h.default.preload) {
        h.default.preload(b.src, c);
        return null;
      } else {
        return <i.default><link rel="preload" href={b.srcSet ? undefined : b.src} {...c} key={"__nimg-" + b.src + b.srcSet + b.sizes} /></i.default>;
      }
    }
    let t = (0, g.forwardRef)((a, b) => {
      let c = (0, g.useContext)(k.RouterContext);
      let d = (0, l.useImageConfig)();
      let {
        onLoad: e,
        onLoadingComplete: h
      } = a;
      let i = (0, g.useRef)(e);
      (0, g.useEffect)(() => {
        i.current = e;
      }, [e]);
      let n = (0, g.useRef)(h);
      (0, g.useEffect)(() => {
        n.current = h;
      }, [h]);
      let [o, p] = (0, g.useState)(false);
      let [q, t] = (0, g.useState)(false);
      let {
        props: u,
        meta: v
      } = (0, j.getImgProps)(a, {
        defaultLoader: m.default,
        imgConf: d,
        blurComplete: o,
        showAltText: q
      });
      return <f.Fragment><_Component {...u} unoptimized={v.unoptimized} placeholder={v.placeholder} fill={v.fill} onLoadRef={i} onLoadingCompleteRef={n} setBlurComplete={p} setShowAltText={t} sizesInput={a.sizes} ref={b} />{v.preload ? <_Component2 isAppRouter={!c} imgAttributes={u} /> : null}</f.Fragment>;
    });
    if ((typeof c.default == "function" || typeof c.default == "object" && c.default !== null) && c.default.__esModule === undefined) {
      Object.defineProperty(c.default, "__esModule", {
        value: true
      });
      Object.assign(c.default, c);
      b.exports = c.default;
    }
  }, 325164, 622788, a => {
    var b = a.i(605500);
    a.s(["default", () => b.Image], 325164);
    var c = a.i(843476);
    var b = b;
    var d = a.i(292941);
    a.s(["default", 0, ({
      alt: a,
      ...e
    }) => <b.Image alt={a} {...e} loader={d.w} />], 622788);
  }, 49381, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "useImageConfig", {
      enumerable: true,
      get: function () {
        return h;
      }
    });
    let d = a.r(271645);
    let e = a.r(987690);
    let f = a.r(918556);
    let g = {
      deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
      imageSizes: [32, 64, 128, 256, 384],
      qualities: [75],
      path: "/_next/image",
      loader: "default",
      dangerouslyAllowSVG: false,
      unoptimized: false
    };
    function h() {
      let a = (0, d.useContext)(f.ImageConfigContext);
      return (0, e.prepareImageConfig)(g, a);
    }
    if ((typeof c.default == "function" || typeof c.default == "object" && c.default !== null) && c.default.__esModule === undefined) {
      Object.defineProperty(c.default, "__esModule", {
        value: true
      });
      Object.assign(c.default, c);
      b.exports = c.default;
    }
  }, 818581, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "useMergedRef", {
      enumerable: true,
      get: function () {
        return e;
      }
    });
    let d = a.r(271645);
    function e(a, b) {
      let c = (0, d.useRef)(null);
      let e = (0, d.useRef)(null);
      return (0, d.useCallback)(d => {
        if (d === null) {
          let a = c.current;
          if (a) {
            c.current = null;
            a();
          }
          let b = e.current;
          if (b) {
            e.current = null;
            b();
          }
        } else {
          if (a) {
            c.current = f(a, d);
          }
          if (b) {
            e.current = f(b, d);
          }
        }
      }, [a, b]);
    }
    function f(a, b) {
      if (typeof a != "function") {
        a.current = b;
        return () => {
          a.current = null;
        };
      }
      {
        let c = a(b);
        if (typeof c == "function") {
          return c;
        } else {
          return () => a(null);
        }
      }
    }
    if ((typeof c.default == "function" || typeof c.default == "object" && c.default !== null) && c.default.__esModule === undefined) {
      Object.defineProperty(c.default, "__esModule", {
        value: true
      });
      Object.assign(c.default, c);
      b.exports = c.default;
    }
  }, 670965, (a, b, c) => {
    function d(a, b) {
      let c = a || 75;
      if (b?.qualities?.length) {
        return b.qualities.reduce((a, b) => Math.abs(b - c) < Math.abs(a - c) ? b : a, b.qualities[0]);
      } else {
        return c;
      }
    }
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "findClosestQuality", {
      enumerable: true,
      get: function () {
        return d;
      }
    });
  }, 908927, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "getImgProps", {
      enumerable: true,
      get: function () {
        return i;
      }
    });
    let d = a.r(543369);
    let e = a.r(488143);
    let f = ["-moz-initial", "fill", "none", "scale-down", undefined];
    function g(a) {
      return a.default !== undefined;
    }
    function h(a) {
      if (a === undefined) {
        return a;
      } else if (typeof a == "number") {
        if (Number.isFinite(a)) {
          return a;
        } else {
          return 0 / 0;
        }
      } else if (typeof a == "string" && /^[0-9]+$/.test(a)) {
        return parseInt(a, 10);
      } else {
        return 0 / 0;
      }
    }
    function i({
      src: a,
      sizes: b,
      unoptimized: c = false,
      priority: j = false,
      preload: k = false,
      loading: l,
      className: m,
      quality: n,
      width: o,
      height: p,
      fill: q = false,
      style: r,
      overrideSrc: s,
      onLoad: t,
      onLoadingComplete: u,
      placeholder: v = "empty",
      blurDataURL: w,
      fetchPriority: x,
      decoding: y = "async",
      layout: z,
      objectFit: A,
      objectPosition: B,
      lazyBoundary: C,
      lazyRoot: D,
      ...E
    }, F) {
      var G;
      let H;
      let I;
      let {
        imgConf: J,
        showAltText: K,
        blurComplete: L,
        defaultLoader: M
      } = F;
      if (M === undefined) {
        throw Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config");
      }
      let N = E.loader || M;
      delete E.loader;
      delete E.srcSet;
      let O = "__next_img_default" in N;
      if (O) {
        if (J.loader === "custom") {
          throw Error(`Image with src "${a}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`);
        }
      } else {
        let a = N;
        N = b => {
          let {
            config: c,
            ...d
          } = b;
          return a(d);
        };
      }
      if (z) {
        if (z === "fill") {
          q = true;
        }
        let a = {
          intrinsic: {
            maxWidth: "100%",
            height: "auto"
          },
          responsive: {
            width: "100%",
            height: "auto"
          }
        }[z];
        if (a) {
          r = {
            ...r,
            ...a
          };
        }
        let c = {
          responsive: "100vw",
          fill: "100vw"
        }[z];
        if (c && !b) {
          b = c;
        }
      }
      let P = "";
      let Q = h(o);
      let R = h(p);
      if ((G = a) && typeof G == "object" && (g(G) || G.src !== undefined)) {
        let b = g(a) ? a.default : a;
        if (!b.src) {
          throw Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(b)}`);
        }
        if (!b.height || !b.width) {
          throw Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(b)}`);
        }
        H = b.blurWidth;
        I = b.blurHeight;
        w = w || b.blurDataURL;
        P = b.src;
        if (!q) {
          if (Q || R) {
            if (Q && !R) {
              let a = Q / b.width;
              R = Math.round(b.height * a);
            } else if (!Q && R) {
              let a = R / b.height;
              Q = Math.round(b.width * a);
            }
          } else {
            Q = b.width;
            R = b.height;
          }
        }
      }
      let S = !j && !k && (l === "lazy" || l === undefined);
      if (!(a = typeof a == "string" ? a : P) || a.startsWith("data:") || a.startsWith("blob:")) {
        c = true;
        S = false;
      }
      if (J.unoptimized) {
        c = true;
      }
      if (O && !J.dangerouslyAllowSVG && a.split("?", 1)[0].endsWith(".svg")) {
        c = true;
      }
      let T = h(n);
      let U = Object.assign(q ? {
        position: "absolute",
        height: "100%",
        width: "100%",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        objectFit: A,
        objectPosition: B
      } : {}, K ? {} : {
        color: "transparent"
      }, r);
      let V = L || v === "empty" ? null : v === "blur" ? `url("data:image/svg+xml;charset=utf-8,${(0, e.getImageBlurSvg)({
        widthInt: Q,
        heightInt: R,
        blurWidth: H,
        blurHeight: I,
        blurDataURL: w || "",
        objectFit: U.objectFit
      })}")` : `url("${v}")`;
      let W = f.includes(U.objectFit) ? U.objectFit === "fill" ? "100% 100%" : "cover" : U.objectFit;
      let X = V ? {
        backgroundSize: W,
        backgroundPosition: U.objectPosition || "50% 50%",
        backgroundRepeat: "no-repeat",
        backgroundImage: V
      } : {};
      let Y = function ({
        config: a,
        src: b,
        unoptimized: c,
        width: e,
        quality: f,
        sizes: g,
        loader: h
      }) {
        if (c) {
          if (b.startsWith("/") && !b.startsWith("//")) {
            let a = (0, d.getDeploymentId)();
            if (b.includes("/_next/static/immutable") && !(0, d.getAssetToken)()) {
              a = undefined;
            } else if (a) {
              let c = b.indexOf("?");
              if (c !== -1) {
                let d = new URLSearchParams(b.slice(c + 1));
                if (!d.get("dpl")) {
                  d.append("dpl", a);
                  b = b.slice(0, c) + "?" + d.toString();
                }
              } else {
                b += `?dpl=${a}`;
              }
            }
          }
          return {
            src: b,
            srcSet: undefined,
            sizes: undefined
          };
        }
        let {
          widths: i,
          kind: j
        } = function ({
          deviceSizes: a,
          allSizes: b
        }, c, d) {
          if (d) {
            let c = /(^|\s)(1?\d?\d)vw/g;
            let e = [];
            for (let a; a = c.exec(d);) {
              e.push(parseInt(a[2]));
            }
            if (e.length) {
              let c = Math.min(...e) * 0.01;
              return {
                widths: b.filter(b => b >= a[0] * c),
                kind: "w"
              };
            }
            return {
              widths: b,
              kind: "w"
            };
          }
          if (typeof c != "number") {
            return {
              widths: a,
              kind: "w"
            };
          } else {
            return {
              widths: [...new Set([c, c * 2].map(a => b.find(b => b >= a) || b[b.length - 1]))],
              kind: "x"
            };
          }
        }(a, e, g);
        let k = i.length - 1;
        return {
          sizes: g || j !== "w" ? g : "100vw",
          srcSet: i.map((c, d) => `${h({
            config: a,
            src: b,
            quality: f,
            width: c
          })} ${j === "w" ? c : d + 1}${j}`).join(", "),
          src: h({
            config: a,
            src: b,
            quality: f,
            width: i[k]
          })
        };
      }({
        config: J,
        src: a,
        unoptimized: c,
        width: Q,
        quality: T,
        sizes: b,
        loader: N
      });
      let Z = S ? "lazy" : l;
      return {
        props: {
          ...E,
          loading: Z,
          fetchPriority: x,
          width: Q,
          height: R,
          decoding: y,
          className: m,
          style: {
            ...U,
            ...X
          },
          sizes: Y.sizes,
          srcSet: Y.srcSet,
          src: s || Y.src
        },
        meta: {
          unoptimized: c,
          preload: k || j,
          placeholder: v,
          fill: q
        }
      };
    }
  }, 325633, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    var d = {
      default: function () {
        return p;
      },
      defaultHead: function () {
        return l;
      }
    };
    for (var e in d) {
      Object.defineProperty(c, e, {
        enumerable: true,
        get: d[e]
      });
    }
    let f = a.r(555682);
    let g = a.r(190809);
    let h = a.r(843476);
    let i = g._(a.r(271645));
    let j = f._(a.r(898879));
    let k = a.r(742732);
    function l() {
      return [<meta charSet="utf-8" key="charset" />, <meta name="viewport" content="width=device-width" key="viewport" />];
    }
    function m(a, b) {
      if (typeof b == "string" || typeof b == "number") {
        return a;
      } else if (b.type === i.default.Fragment) {
        return a.concat(i.default.Children.toArray(b.props.children).reduce((a, b) => typeof b == "string" || typeof b == "number" ? a : a.concat(b), []));
      } else {
        return a.concat(b);
      }
    }
    let n = ["name", "httpEquiv", "charSet", "itemProp"];
    function o(a) {
      let b;
      let c;
      let d;
      let e;
      return a.reduce(m, []).reverse().concat(l().reverse()).filter((b = new Set(), c = new Set(), d = new Set(), e = {}, a => {
        let f = true;
        let g = false;
        if (a.key && typeof a.key != "number" && a.key.indexOf("$") > 0) {
          g = true;
          let c = a.key.slice(a.key.indexOf("$") + 1);
          if (b.has(c)) {
            f = false;
          } else {
            b.add(c);
          }
        }
        switch (a.type) {
          case "title":
          case "base":
            if (c.has(a.type)) {
              f = false;
            } else {
              c.add(a.type);
            }
            break;
          case "meta":
            for (let b = 0, c = n.length; b < c; b++) {
              let c = n[b];
              if (a.props.hasOwnProperty(c)) {
                if (c === "charSet") {
                  if (d.has(c)) {
                    f = false;
                  } else {
                    d.add(c);
                  }
                } else {
                  let b = a.props[c];
                  let d = e[c] || new Set();
                  if ((c !== "name" || !g) && d.has(b)) {
                    f = false;
                  } else {
                    d.add(b);
                    e[c] = d;
                  }
                }
              }
            }
        }
        return f;
      })).reverse().map((a, b) => {
        let c = a.key || b;
        return i.default.cloneElement(a, {
          key: c
        });
      });
    }
    let p = function ({
      children: a
    }) {
      let b = (0, i.useContext)(k.HeadManagerContext);
      return <j.default reduceComponentsToState={o} headManager={b}>{a}</j.default>;
    };
    if ((typeof c.default == "function" || typeof c.default == "object" && c.default !== null) && c.default.__esModule === undefined) {
      Object.defineProperty(c.default, "__esModule", {
        value: true
      });
      Object.assign(c.default, c);
      b.exports = c.default;
    }
  }, 488143, (a, b, c) => {
    function d({
      widthInt: a,
      heightInt: b,
      blurWidth: c,
      blurHeight: e,
      blurDataURL: f,
      objectFit: g
    }) {
      let h = c ? c * 40 : a;
      let i = e ? e * 40 : b;
      let j = h && i ? `viewBox='0 0 ${h} ${i}'` : "";
      return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${j}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${j ? "none" : g === "contain" ? "xMidYMid" : g === "cover" ? "xMidYMid slice" : "none"}' style='filter: url(%23b);' href='${f}'/%3E%3C/svg%3E`;
    }
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "getImageBlurSvg", {
      enumerable: true,
      get: function () {
        return d;
      }
    });
  }, 918556, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "ImageConfigContext", {
      enumerable: true,
      get: function () {
        return f;
      }
    });
    let d = a.r(555682)._(a.r(271645));
    let e = a.r(987690);
    let f = d.default.createContext(e.imageConfigDefault);
  }, 987690, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    var d = {
      VALID_LOADERS: function () {
        return f;
      },
      imageConfigDefault: function () {
        return j;
      },
      prepareImageConfig: function () {
        return i;
      }
    };
    for (var e in d) {
      Object.defineProperty(c, e, {
        enumerable: true,
        get: d[e]
      });
    }
    let f = ["default", "imgix", "cloudinary", "akamai", "custom"];
    let g = {};
    let h = new WeakMap();
    function i(a, b) {
      let c = a ?? g;
      let d = b ?? g;
      let e = h.get(c);
      if (e) {
        let a = e.get(d);
        if (a) {
          return a;
        }
      }
      let f = a || b || j;
      let i = [...f.deviceSizes].sort((a, b) => a - b);
      let k = [...f.imageSizes];
      let l = {
        deviceSizes: i,
        imageSizes: k,
        allSizes: [...i, ...k].sort((a, b) => a - b),
        qualities: f.qualities === undefined ? undefined : [...f.qualities].sort((a, b) => a - b),
        path: f.path,
        loader: f.loader,
        dangerouslyAllowSVG: f.dangerouslyAllowSVG,
        unoptimized: f.unoptimized,
        domains: f.domains,
        remotePatterns: f.remotePatterns,
        localPatterns: typeof window === "undefined" && b !== undefined ? b.localPatterns : f.localPatterns,
        output: f.output
      };
      if (!e) {
        e = new WeakMap();
        h.set(c, e);
      }
      e.set(d, l);
      return l;
    }
    let j = {
      deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
      imageSizes: [32, 48, 64, 96, 128, 256, 384],
      path: "/_next/image",
      loader: "default",
      loaderFile: "",
      domains: [],
      disableStaticImages: false,
      minimumCacheTTL: 14400,
      formats: ["image/webp"],
      maximumDiskCacheSize: undefined,
      maximumRedirects: 3,
      maximumResponseBody: 50000000,
      dangerouslyAllowLocalIP: false,
      dangerouslyAllowSVG: false,
      contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
      contentDispositionType: "attachment",
      localPatterns: undefined,
      remotePatterns: [],
      qualities: [75],
      unoptimized: false,
      customCacheHandler: false
    };
  }, 1948, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "default", {
      enumerable: true,
      get: function () {
        return g;
      }
    });
    let d = a.r(670965);
    let e = a.r(543369);
    function f({
      config: a,
      src: b,
      width: c,
      quality: g
    }) {
      let h = (0, e.getDeploymentId)();
      if (b.startsWith("/") && !b.startsWith("//")) {
        if (b.includes("/_next/static/immutable") && !(0, e.getAssetToken)()) {
          h = undefined;
        } else {
          let a = b.indexOf("?");
          if (a !== -1) {
            let c = new URLSearchParams(b.slice(a + 1));
            let d = c.get("dpl");
            if (d) {
              h = d;
              c.delete("dpl");
              let e = c.toString();
              b = b.slice(0, a) + (e ? "?" + e : "");
            }
          }
        }
      }
      if (b.startsWith("/") && b.includes("?") && a.localPatterns?.length === 1 && a.localPatterns[0].pathname === "**" && a.localPatterns[0].search === "") {
        throw Error(`Image with src "${b}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`);
      }
      let i = (0, d.findClosestQuality)(g, a);
      return `${a.path}?url=${encodeURIComponent(b)}&w=${c}&q=${i}${b.startsWith("/") && h ? `&dpl=${h}` : ""}`;
    }
    f.__next_img_default = true;
    let g = f;
  }, 65856, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "RouterContext", {
      enumerable: true,
      get: function () {
        return d;
      }
    });
    let d = a.r(555682)._(a.r(271645)).default.createContext(null);
  }, 195057, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    var d = {
      formatUrl: function () {
        return h;
      },
      formatWithValidation: function () {
        return j;
      },
      urlObjectKeys: function () {
        return i;
      }
    };
    for (var e in d) {
      Object.defineProperty(c, e, {
        enumerable: true,
        get: d[e]
      });
    }
    let f = a.r(190809)._(a.r(998183));
    let g = /https?|ftp|gopher|file/;
    function h(a) {
      let {
        auth: b,
        hostname: c
      } = a;
      let d = a.protocol || "";
      let e = a.pathname || "";
      let h = a.hash || "";
      let i = a.query || "";
      let j = false;
      b = b ? encodeURIComponent(b).replace(/%3A/i, ":") + "@" : "";
      if (a.host) {
        j = b + a.host;
      } else if (c) {
        j = b + (~c.indexOf(":") ? `[${c}]` : c);
        if (a.port) {
          j += ":" + a.port;
        }
      }
      if (i && typeof i == "object") {
        i = String(f.urlQueryToSearchParams(i));
      }
      let k = a.search || i && `?${i}` || "";
      if (d && !d.endsWith(":")) {
        d += ":";
      }
      if (a.slashes || (!d || g.test(d)) && j !== false) {
        j = "//" + (j || "");
        if (e && e[0] !== "/") {
          e = "/" + e;
        }
      } else {
        j ||= "";
      }
      if (h && h[0] !== "#") {
        h = "#" + h;
      }
      if (k && k[0] !== "?") {
        k = "?" + k;
      }
      e = e.replace(/[?#]/g, encodeURIComponent);
      k = k.replace("#", "%23");
      return `${d}${j}${e}${k}${h}`;
    }
    let i = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];
    function j(a) {
      return h(a);
    }
  }, 573668, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "isLocalURL", {
      enumerable: true,
      get: function () {
        return f;
      }
    });
    let d = a.r(718967);
    let e = a.r(652817);
    function f(a) {
      if (!(0, d.isAbsoluteUrl)(a)) {
        return true;
      }
      try {
        let b = (0, d.getLocationOrigin)();
        let c = new URL(a, b);
        return c.origin === b && (0, e.hasBasePath)(c.pathname);
      } catch (a) {
        return false;
      }
    }
  }, 898879, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    Object.defineProperty(c, "default", {
      enumerable: true,
      get: function () {
        return h;
      }
    });
    let d = a.r(271645);
    let e = typeof window === "undefined";
    let f = e ? () => {} : d.useLayoutEffect;
    let g = e ? () => {} : d.useEffect;
    function h(a) {
      let {
        headManager: b,
        reduceComponentsToState: c
      } = a;
      function h() {
        if (b && b.mountedInstances) {
          let a = d.Children.toArray(Array.from(b.mountedInstances).filter(Boolean));
          b.updateHead(c(a));
        }
      }
      if (e) {
        b?.mountedInstances?.add(a.children);
        h();
      }
      f(() => {
        b?.mountedInstances?.add(a.children);
        return () => {
          b?.mountedInstances?.delete(a.children);
        };
      });
      f(() => {
        if (b) {
          b._pendingUpdate = h;
        }
        return () => {
          if (b) {
            b._pendingUpdate = h;
          }
        };
      });
      g(() => {
        if (b && b._pendingUpdate) {
          b._pendingUpdate();
          b._pendingUpdate = null;
        }
        return () => {
          if (b && b._pendingUpdate) {
            b._pendingUpdate();
            b._pendingUpdate = null;
          }
        };
      });
      return null;
    }
  }, 718967, (a, b, c) => {
    Object.defineProperty(c, "__esModule", {
      value: true
    });
    var d = {
      DecodeError: function () {
        return q;
      },
      MiddlewareNotFoundError: function () {
        return u;
      },
      MissingStaticPage: function () {
        return t;
      },
      NormalizeError: function () {
        return r;
      },
      PageNotFoundError: function () {
        return s;
      },
      SP: function () {
        return o;
      },
      ST: function () {
        return p;
      },
      WEB_VITALS: function () {
        return f;
      },
      execOnce: function () {
        return g;
      },
      getDisplayName: function () {
        return l;
      },
      getLocationOrigin: function () {
        return j;
      },
      getURL: function () {
        return k;
      },
      isAbsoluteUrl: function () {
        return i;
      },
      isResSent: function () {
        return m;
      },
      loadGetInitialProps: function () {
        return async function a(b, c) {
          let d = c.res || c.ctx && c.ctx.res;
          if (!b.getInitialProps) {
            if (c.ctx && c.Component) {
              return {
                pageProps: await a(c.Component, c.ctx)
              };
            } else {
              return {};
            }
          }
          let e = await b.getInitialProps(c);
          if (d && m(d)) {
            return e;
          }
          if (!e) {
            throw Error(`"${l(b)}.getInitialProps()" should resolve to an object. But found "${e}" instead.`);
          }
          return e;
        };
      },
      normalizeRepeatedSlashes: function () {
        return n;
      },
      stringifyError: function () {
        return v;
      }
    };
    for (var e in d) {
      Object.defineProperty(c, e, {
        enumerable: true,
        get: d[e]
      });
    }
    let f = ["CLS", "FCP", "INP", "LCP", "TTFB"];
    function g(a) {
      let b;
      let c = false;
      return (...d) => {
        if (!c) {
          c = true;
          b = a(...d);
        }
        return b;
      };
    }
    let h = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/;
    let i = a => {
      let b = a.charCodeAt(0);
      return (!!(b >= 65) && !!(b <= 90) || !!(b >= 97) && !!(b <= 122)) && h.test(a);
    };
    function j() {
      let {
        protocol: a,
        hostname: b,
        port: c
      } = window.location;
      return `${a}//${b}${c ? ":" + c : ""}`;
    }
    function k() {
      let {
        href: a
      } = window.location;
      let b = j();
      return a.substring(b.length);
    }
    function l(a) {
      if (typeof a == "string") {
        return a;
      } else {
        return a.displayName || a.name || "Unknown";
      }
    }
    function m(a) {
      return a.finished || a.headersSent;
    }
    function n(a) {
      let b = a.split("?");
      return b[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (b[1] ? `?${b.slice(1).join("?")}` : "");
    }
    let o = typeof performance !== "undefined";
    let p = o && ["mark", "measure", "getEntriesByName"].every(a => typeof performance[a] == "function");
    class q extends Error {}
    class r extends Error {}
    class s extends Error {
      constructor(a) {
        super();
        this.code = "ENOENT";
        this.name = "PageNotFoundError";
        this.message = `Cannot find module for page: ${a}`;
      }
    }
    class t extends Error {
      constructor(a, b) {
        super();
        this.message = `Failed to load static file for page: ${a} ${b}`;
      }
    }
    class u extends Error {
      constructor() {
        super();
        this.code = "ENOENT";
        this.message = "Cannot find the middleware module";
      }
    }
    function v(a) {
      return JSON.stringify({
        message: a.message,
        stack: a.stack
      });
    }
  }, 962411, a => {
    var b = a.i(843476);
    var c = a.i(343794);
    var d = a.i(689355);
    var e = a.i(647255);
    function f({
      as: _Component3,
      level: g,
      font: h,
      className: i,
      ...j
    }) {
      return <_Component3 className={(0, c.default)(d.default[(0, e.R)(g, h ?? "sans")], i)} data-component="Headline" {...j} />;
    }
    f.displayName = "Headline";
    a.s(["f", 0, f]);
  }, 365499, a => {
    var b = a.i(843476);
    var c = a.i(522016);
    var d = a.i(432733);
    var e = a.i(339642);
    a.s(["f", 0, function ({
      prefetch: a,
      target: f,
      rel: g,
      ...h
    }) {
      let i = typeof h.href == "string" ? h.href : h.href.pathname;
      let j = !f && (0, d.a)(i);
      return <c.default {...h} prefetch={a ?? false} target={j ? "_blank" : f} rel={(0, e.f)(j ? g ?? "noopener" : g, i)} />;
    }]);
  }, 647255, a => {
    a.s(["$", 0, function (a, b) {
      if (b === "mono") {
        return `caption-${a}--mono`;
      } else {
        return `caption-${a}`;
      }
    }, "J", 0, function (a, b) {
      if (b === "serif") {
        return `display-${a}--serif`;
      } else {
        return `display-${a}`;
      }
    }, "R", 0, function (a, b) {
      if (b === "serif") {
        return `headline-${a}--serif`;
      } else {
        return `headline-${a}`;
      }
    }, "d", 0, function (a) {
      return `weight--${a}`;
    }, "e", 0, function (a, b) {
      if (b === "serif") {
        return `body-${a}--serif`;
      } else {
        return `body-${a}`;
      }
    }, "r", 0, function () {
      return "strike";
    }]);
  }, 536988, a => {
    var b = a.i(843476);
    var c = a.i(190585);
    var d = a.i(976921);
    a.s(["f", 0, ({
      src: a,
      alt: e,
      ...f
    }) => {
      let g = f.unoptimized;
      if (typeof a == "string") {
        var h;
        let b;
        if (!(0, c.x)(a)) {
          a = !(b = new URL(h = (0, d.X)(a))).pathname.startsWith("/images/") || !b.pathname.endsWith(".webp") || b.searchParams.has("fm") ? h : (b.searchParams.set("fm", "webp"), b.toString());
        }
        g = g ?? new URL(a, "https://x").pathname.endsWith(".svg");
      }
      return <c.U src={a} alt={e} {...f} unoptimized={g} />;
    }]);
  }, 190585, a => {
    var b = a.i(843476);
    var c = a.i(325164);
    var d = a.i(244797);
    var e = a.i(292941);
    var f = a.i(622788);
    function g(a) {
      return typeof a == "string" && ((0, d.w)(a) || (0, d.x)(a));
    }
    a.s(["U", 0, ({
      src: a,
      alt: d,
      ...h
    }) => {
      let i = typeof d == "string" ? d.trim() : d;
      if (g(a)) {
        if ((0, e.v)(a)) {
          return <f.default src={a} alt={i} {...h} />;
        } else {
          return <c.default src={a} alt={i} {...h} unoptimized={true} />;
        }
      } else {
        return <c.default src={a} alt={i} {...h} />;
      }
    }, "x", 0, g]);
  }, 976921, a => {
    let b = "https://cdn.sanity.io";
    let c = "https://www-cdn.anthropic.com";
    a.s(["X", 0, function (a) {
      if (c && new URL(a).origin === b) {
        return a.replace(b, c);
      } else {
        return a;
      }
    }, "p", 0, function (a) {
      let d = new URL(a.url);
      if (d.origin !== b || !d.pathname.startsWith("/files/")) {
        return a.url;
      }
      let e = d.pathname.split("/").pop();
      if (!a.originalFilename) {
        return `${c}/${e}`;
      }
      {
        let b = e.split(".")[0];
        return `${c}/${b}/${a.originalFilename}`;
      }
    }]);
  }, 244797, 292941, a => {
    let b = ["assets.claude.com", "assets-staging.claude.com"];
    let c = new Set(b);
    let d = new Set([...b]);
    let e = /^\/[0-9a-f]{40}\.(jpe?g|png|webp|avif|jp2)$/;
    let f = /^(sig|signature|token|x-goog-signature|x-amz-signature)$/i;
    function g(a) {
      if (!a) {
        return null;
      }
      try {
        let b = new URL(a);
        if (b.protocol === "https:") {
          return b;
        } else {
          return null;
        }
      } catch {
        return null;
      }
    }
    function h(a) {
      let b = g(a);
      return !!b && c.has(b.hostname);
    }
    function i(a) {
      let b = g(a);
      return !!b && h(a) && e.test(b.pathname);
    }
    function j(a) {
      let b = g(a);
      if (!b || !d.has(b.hostname)) {
        return false;
      }
      if (b.pathname.startsWith("/assets/preview/")) {
        return true;
      }
      for (let a of b.searchParams.keys()) {
        if (f.test(a)) {
          return true;
        }
      }
      return false;
    }
    function k(a) {
      let b = a.indexOf("#");
      let c = b === -1 ? a.length : b;
      let d = a.slice(0, c).indexOf("?");
      if (d === -1) {
        return {
          base: a.slice(0, c),
          pairs: [],
          fragment: a.slice(c)
        };
      } else {
        return {
          base: a.slice(0, d),
          pairs: a.slice(d + 1, c).split("&").filter(Boolean),
          fragment: a.slice(c)
        };
      }
    }
    a.s(["C", 0, function (a, b) {
      if (!a || !function (a) {
        try {
          new URL(a, "https://relative.invalid");
          return true;
        } catch {
          return false;
        }
      }(a) || j(a)) {
        return a;
      }
      let c = new URLSearchParams(function (a, b) {
        let c = Object.entries(b).map(([a, b]) => [a, String(b)]);
        if (!i(a)) {
          return c;
        }
        let d = g(a)?.searchParams;
        let e = c.some(([a]) => a === "fm") || !!d?.has("fm");
        return c.filter(([a]) => a === "auto" ? !e : !d?.has(a)).map(([a, b]) => a === "auto" ? ["fm", "webp"] : a === "fm" && (b === "jpg" || b === "pjpg") ? ["fm", "jpeg"] : [a, b]);
      }(a, b)).toString();
      if (!c) {
        return a;
      }
      let d = a.indexOf("#");
      let e = d === -1 ? a : a.slice(0, d);
      let f = d === -1 ? "" : a.slice(d);
      return `${e}${e.includes("?") ? "&" : "?"}${c}${f}`;
    }, "R", 0, i, "w", 0, h, "x", 0, j], 244797);
    let l = a => a.split("=", 1)[0];
    let m = (a, b) => a.find(a => l(a) === b)?.slice(b.length + 1);
    function n(a) {
      return !!i(a) && !j(a) && m(k(a).pairs, "h") === undefined;
    }
    a.s(["v", 0, n, "w", 0, function ({
      src: a,
      width: b,
      quality: c
    }) {
      if (!n(a)) {
        return a;
      }
      let {
        base: d,
        pairs: e,
        fragment: f
      } = k(a);
      let g = a => m(e, a) !== undefined;
      let h = Number(m(e, "w")) || Infinity;
      let i = `w=${Math.min(Math.round(b), h)}`;
      let j = e.filter(a => l(a) !== "auto").map(a => /^fm=p?jpg$/.test(a) ? "fm=jpeg" : a);
      let o = g("w") ? j.map(a => l(a) === "w" ? i : a) : [...j, i];
      if (!g("q")) {
        o.push(`q=${c ?? 70}`);
      }
      if (!g("fm")) {
        o.push("fm=webp");
      }
      if (!g("fit")) {
        o.push("fit=max");
      }
      return `${d}?${o.join("&")}${f}`;
    }], 292941);
  }, 428111, 823565, 221584, a => {
    var b = a.i(247167);
    let c = [{
      slug: "societal-impacts",
      title: "Societal Impacts"
    }, {
      slug: "alignment",
      title: "Alignment"
    }, {
      slug: "engineering",
      title: "Engineering",
      path: "/engineering"
    }, {
      slug: "economics",
      title: "Economics"
    }, {
      slug: "frontier-red-team",
      title: "Frontier Red Team"
    }, {
      slug: "interpretability",
      title: "Interpretability"
    }, {
      slug: "science",
      title: "Science",
      path: "/science"
    }];
    let d = [{
      slug: "safety",
      title: "Safety"
    }, {
      slug: "policy",
      title: "Policy"
    }, {
      slug: "economy-and-society",
      title: "Economy & Society"
    }, {
      slug: "beneficial-deployments",
      title: "Beneficial Deployments"
    }, {
      slug: "claude",
      title: "Claude"
    }, {
      slug: "understanding-ai",
      title: "Understanding AI"
    }, {
      slug: "anthropic",
      title: "Anthropic"
    }, {
      slug: "author",
      title: "Author"
    }];
    let e = [{
      slug: "product",
      title: "Product"
    }, {
      slug: "company",
      title: "Company"
    }];
    let f = [{
      slug: "product",
      title: "Product",
      group: "product"
    }, {
      slug: "models",
      title: "Models",
      group: "product"
    }, {
      slug: "safeguards",
      title: "Safeguards",
      group: "product"
    }, {
      slug: "security",
      title: "Security",
      group: "product"
    }, {
      slug: "features",
      title: "Features",
      group: "product"
    }, {
      slug: "announcements",
      title: "Announcements",
      group: "company"
    }, {
      slug: "partnerships",
      title: "Partnerships",
      group: "company"
    }, {
      slug: "policy",
      title: "Policy",
      group: "company"
    }];
    let g = [{
      slug: "publication",
      title: "Publications"
    }, {
      slug: "report",
      title: "Reports",
      defaultView: "table"
    }];
    g[0].slug;
    let h = {};
    let i = {
      economics: {
        articlesTitle: "Reports",
        articlesNoun: {
          one: "report",
          many: "reports"
        },
        tabs: [{
          slug: "working-papers",
          title: "Working Papers",
          source: "workingPapers"
        }]
      }
    };
    function j(a) {
      return c.some(b => b.slug === a);
    }
    function k(a) {
      return f.some(b => b.slug === a);
    }
    function l(a) {
      return f.filter(b => b.group === a);
    }
    [{
      slug: "beneficial-deployments",
      title: "Beneficial Deployments",
      path: "/beneficial-deployments"
    }, {
      slug: "threat-intelligence",
      title: "Threat Intelligence",
      path: "/threat-intelligence"
    }, {
      slug: "economic-futures",
      title: "Economic Futures",
      path: "/economic-futures"
    }, {
      slug: "institute",
      title: "Institute",
      path: "/institute",
      teams: ["frontier-red-team", "economics", "societal-impacts"]
    }, {
      slug: "q4",
      title: "Q4 feed",
      path: "/api/feed/q4",
      feedOnly: true,
      newsCategories: ["announcements"]
    }].filter(a => !("feedOnly" in a) || !a.feedOnly);
    a.s(["B", 0, function (a) {
      if (j(a)) {
        return i[a];
      } else {
        return undefined;
      }
    }, "L", 0, f, "P", 0, c, "Q", 0, e, "R", 0, function (a) {
      return f.find(b => b.slug === a)?.title;
    }, "X", 0, function (a) {
      return c.find(b => b.slug === a)?.path;
    }, "Y", 0, l, "d", 0, k, "m", 0, function (a, b) {
      let c = e.find(b => b.slug === a);
      let d = c ? l(c.slug).map(a => a.slug) : undefined;
      let f = (b ?? []).filter(a => k(a) && (!d || d.includes(a)));
      if (f.length) {
        return f;
      } else {
        return d;
      }
    }, "o", 0, function (a) {
      return d.find(b => b.slug === a)?.title;
    }, "q", 0, function (a) {
      let b = j(a) && h[a] || [];
      return g.filter(a => b.includes(a.slug));
    }], 823565);
    a.s([], 221584);
    var m = a.i(235132);
    let n = b.default.env.NEXT_ENV || "production";
    let o = "https://www.anthropic.com";
    let p = ["claude.ai", new URL(o).hostname];
    m.G;
    false;
    let q = [{
      label: "Gallery",
      value: "gallery"
    }, {
      label: "Table",
      value: "table"
    }, {
      label: "Grid",
      value: "grid"
    }];
    let r = new Set(q.map(a => a.value));
    let s = f.map(({
      title: a,
      slug: b
    }) => ({
      title: a,
      value: b
    }));
    let t = e.map(({
      title: a,
      slug: b
    }) => ({
      title: a,
      value: b,
      filterValues: l(b).map(a => a.slug)
    }));
    let u = c.map(({
      title: a,
      slug: b
    }) => ({
      title: a,
      value: b
    }));
    a.s(["$", 0, u, "A", 0, function (a, b) {
      if (b && a === "gallery") {
        return "grid";
      } else {
        return a;
      }
    }, "C", 0, "ajs_anonymous_id", "D", 0, "website", "E", 0, o, "F", 0, "/images/ant-sensitive.png", "G", 0, function () {
      return !n || n === "production";
    }, "K", 0, ["claude.ai"], "P", 0, [{
      id: "vMs0ieHbEK5WoGsB9XTk",
      name: "Airy"
    }, {
      id: "UbKdqq9lAkvCalTa8f2L",
      name: "Mellow"
    }, {
      id: "VsmpRb45jb91myr5EOaM",
      name: "Buttery"
    }, {
      id: "QWrgeuZDtMDOhtHoRxLl",
      name: "Glassy"
    }, {
      id: "pwZxk0hgaI5sXHcS83sr",
      name: "Rounded"
    }], "V", 0, n, "X", 0, function (a, b) {
      if (a && r.has(a)) {
        return a;
      } else {
        return b;
      }
    }, "Z", 0, "https://assets.claude.ai/sdk/antalytics/atm/anthropic_com/latest.umd.js", "_", 0, "v1", "a", 0, p, "h", 0, [{
      label: "Most recent",
      value: "newest"
    }, {
      label: "Oldest",
      value: "oldest"
    }, {
      label: "Featured",
      value: "featured"
    }, {
      label: "Alphabetical (A-Z)",
      value: "az"
    }, {
      label: "Recently updated",
      value: "updated"
    }], "m", 0, "https://a.anthropic.com", "p", 0, {
      benDep: "/beneficial-deployments",
      caseStudy: "/customers",
      econScenarios: "/institute/econ-scenarios",
      engineering: "/engineering",
      legal: "/legal",
      legalArchive: "/legal/archive",
      news: "/news",
      research: "/research",
      economicIndex: "/economic-index"
    }, "u", 0, s, "v", 0, q, "w", 0, t, "z", 0, "https://www.anthropic.com"], 428111);
  }, 235132, a => {
    let b = "https://pantry-anthropic-com.ant.dev";
    let c = ["https://anthropic-cms.antspace.dev", b];
    a.s(["G", 0, b, "T", 0, c, "n", 0, [32, 64, 128, 256, 384], "o", 0, [640, 828, 1080, 1440, 1920, 2560]]);
  }, 758944, a => {
    var b = a.i(428111);
    var c = a.i(96750);
    function d(a) {
      if (a === "home") {
        return "/";
      } else {
        return `/${a}`;
      }
    }
    let e = function (a) {
      let b = [...new Set(Object.values(a).map(a => a.type))];
      function c(b, c) {
        let d = b ? b.startsWith("drafts.") ? b.slice(7) : b.startsWith("versions.") ? b.split(".").slice(2).join(".") : b : undefined;
        if (d && Object.hasOwn(a, d)) {
          return a[d].slug;
        }
        let e = Object.values(a).filter(a => a.type === c);
        if (e.length === 1) {
          return e[0].slug;
        } else {
          return undefined;
        }
      }
      return {
        singletonPageTypes: b,
        isSingletonPageType: function (a) {
          return b.includes(a);
        },
        singletonSlug: c,
        singletonPath: function (a, b) {
          let e = c(a, b);
          if (e) {
            return d(e);
          } else {
            return undefined;
          }
        }
      };
    }({
      homepage: {
        type: "homepage",
        slug: "home"
      },
      news: {
        type: "news",
        slug: "news"
      },
      overview: {
        type: "research",
        slug: "research"
      },
      benDepPage: {
        type: "benDepPage",
        slug: "beneficial-deployments"
      },
      rspRoadmap: {
        type: "rspRoadmap",
        slug: "responsible-scaling-policy/roadmap"
      },
      legalCenterIndex: {
        type: "legalCenterIndex",
        slug: "legal"
      },
      explore: {
        type: "explore",
        slug: "path-to-hope"
      },
      featureClaudeConstitution: {
        type: "featureClaudeConstitution",
        slug: "constitution"
      },
      featureClaudeCorps: {
        type: "featureClaudeCorps",
        slug: "claude-corps"
      },
      gw: {
        type: "gw",
        slug: "glasswing"
      },
      featureProjectMoo: {
        type: "featureProjectMoo",
        slug: "claude-haiku-5-5"
      },
      featureProjectMoby: {
        type: "featureProjectMoby",
        slug: "claude-sonnet-5-5"
      },
      featureProjectTusk: {
        type: "featureProjectTusk",
        slug: "claude-opus-5-5"
      },
      "claudeModelManatee-fable": {
        type: "claudeModelManatee",
        slug: "claude-fable-and-mythos-5-1"
      },
      featureClint: {
        type: "featureClint",
        slug: "features/81k-interviews"
      },
      featureCepi: {
        type: "featureCepi",
        slug: "features/ebola-response"
      },
      featureClaudeCodeHistory: {
        type: "featureClaudeCodeHistory",
        slug: "features/making-of-claude-code"
      },
      featureClaudeOnMars: {
        type: "featureClaudeOnMars",
        slug: "features/claude-on-mars"
      },
      featureProjectDeal: {
        type: "featureProjectDeal",
        slug: "features/project-deal"
      },
      featureEconScenarios: {
        type: "featureEconScenarios",
        slug: "institute/econ-scenarios"
      },
      featurePacing: {
        type: "featurePacing",
        slug: "institute/measuring-pace-of-ai-development"
      },
      featureSelfImprovement: {
        type: "featureSelfImprovement",
        slug: "institute/recursive-self-improvement"
      },
      "33538bb6-95c5-424c-8812-65b058fe8868": {
        type: "economicIndexPage",
        slug: "economic-index"
      },
      "bf5ceeda-25a7-442d-b1ae-20a44ae86368": {
        type: "economicIndexPage",
        slug: "economic-index-event"
      },
      featureProjectWilly: {
        type: "featureProjectWilly",
        slug: "claude-fable-and-mythos-5-2"
      }
    });
    e.singletonPageTypes;
    let {
      isSingletonPageType: f,
      singletonSlug: g,
      singletonPath: h
    } = e;
    function i(a) {
      if (!a) {
        return "";
      }
      if (a._type === "article" && "linkedUrl" in a && a.linkedUrl) {
        return (0, c.f)(a.linkedUrl) ?? "";
      }
      let {
        _type: e,
        slug: g
      } = a;
      if (!e || !g) {
        return "";
      }
      let i = typeof g == "string" ? g : g?.current;
      if (e === "article") {
        if ("articleType" in a && a.articleType === "research") {
          return `${b.p.research}/${i}`;
        } else {
          return `${b.p.news}/${i}`;
        }
      }
      if (e === "page") {
        let a = "/" + i;
        if (a === "/home") {
          a = "/";
        }
        return a;
      }
      if (e === "post") {
        if ("directories" in a) {
          let {
            value: c
          } = a?.directories?.[0] || {};
          if (c === "research") {
            return `${b.p.research}/${i}`;
          } else if (c === "case-study") {
            return `${b.p.caseStudy}/${i}`;
          } else {
            return `${b.p.news}/${i}`;
          }
        }
        return `${b.p.news}/${i}`;
      }
      if (e === "legalPage") {
        return `${b.p.legal}/${i}`;
      }
      if (e === "collectionPage") {
        return `/${i}`;
      } else if (f(e)) {
        return h("_id" in a ? a._id : undefined, e) ?? d(i);
      } else if (e === "externalLink") {
        return (0, c.f)(i) ?? "";
      }
      console.error(`No matching entry type was found for '${e}: ${i}'`);
    }
    a.s(["J", 0, i, "y", 0, function (a) {
      if (a.page) {
        return i(a.page);
      } else {
        return (0, c.f)(a.url);
      }
    }], 758944);
  }, 432733, 339642, a => {
    var b = a.i(428111);
    let c = a => a.replace(/^www\./, "");
    function d() {
      return [b.E, b.z].map(a => c(new URL(a).hostname));
    }
    a.s(["E", 0, d, "a", 0, function (a) {
      if (!a || !/^https?:\/\//i.test(a)) {
        return false;
      }
      try {
        return !d().includes(c(new URL(a).hostname));
      } catch {
        return false;
      }
    }, "n", 0, c], 432733);
    a.s(["f", 0, function (a, e) {
      if (!function (a) {
        if (!a) {
          return false;
        }
        try {
          let e = new URL(a, b.E);
          return d().includes(c(e.hostname)) && /^\/search(\/|$)/.test(e.pathname);
        } catch {
          return false;
        }
      }(e)) {
        return a;
      } else if (a) {
        return `${a} nofollow`;
      } else {
        return "nofollow";
      }
    }], 339642);
  }, 96750, a => {
    let b = /^[a-z][a-z0-9+.-]*:/i;
    let c = /^(https?:|mailto:|tel:)/i;
    a.s(["f", 0, function (a) {
      let d = typeof a == "string" ? a.trim() : "";
      if (!d) {
        return;
      }
      let e = d.replace(/[\u0000-\u0020]/g, "");
      if (!e.startsWith("//")) {
        if (b.test(e)) {
          if (c.test(e)) {
            return d;
          } else {
            return undefined;
          }
        } else {
          return d;
        }
      }
    }]);
  }];
})(), 343794, (a, b, c) => {
  (function () {
    "use strict";

    var c = {}.hasOwnProperty;
    function d() {
      var a = "";
      for (var b = 0; b < arguments.length; b++) {
        var f = arguments[b];
        if (f) {
          a = e(a, function (a) {
            if (typeof a == "string" || typeof a == "number") {
              return a;
            }
            if (typeof a != "object") {
              return "";
            }
            if (Array.isArray(a)) {
              return d.apply(null, a);
            }
            if (a.toString !== Object.prototype.toString && !a.toString.toString().includes("[native code]")) {
              return a.toString();
            }
            var b = "";
            for (var f in a) {
              if (c.call(a, f) && a[f]) {
                b = e(b, f);
              }
            }
            return b;
          }(f));
        }
      }
      return a;
    }
    function e(a, b) {
      if (b) {
        if (a) {
          return a + " " + b;
        } else {
          return a + b;
        }
      } else {
        return a;
      }
    }
    if (b.exports) {
      d.default = d;
      b.exports = d;
    } else if (typeof define == "function" && typeof define.amd == "object" && define.amd) {
      if (d !== undefined) {
        a.v(d);
      }
    } else {
      window.classNames = d;
    }
  })();
}, 689355, a => {
  a.v({
    "body-1": "tOQyXa_body-1",
    "body-1--serif": "tOQyXa_body-1--serif",
    "body-2": "tOQyXa_body-2",
    "body-2--serif": "tOQyXa_body-2--serif",
    "body-3": "tOQyXa_body-3",
    "body-3--serif": "tOQyXa_body-3--serif",
    "body-4": "tOQyXa_body-4",
    "body-4--serif": "tOQyXa_body-4--serif",
    "caption-1": "tOQyXa_caption-1",
    "caption-1--mono": "tOQyXa_caption-1--mono",
    "caption-2": "tOQyXa_caption-2",
    "caption-2--mono": "tOQyXa_caption-2--mono",
    "display-1": "tOQyXa_display-1",
    "display-1--serif": "tOQyXa_display-1--serif",
    "display-2": "tOQyXa_display-2",
    "display-2--serif": "tOQyXa_display-2--serif",
    "headline-1": "tOQyXa_headline-1",
    "headline-1--serif": "tOQyXa_headline-1--serif",
    "headline-2": "tOQyXa_headline-2",
    "headline-2--serif": "tOQyXa_headline-2--serif",
    "headline-3": "tOQyXa_headline-3",
    "headline-3--serif": "tOQyXa_headline-3--serif",
    "headline-4": "tOQyXa_headline-4",
    "headline-4--serif": "tOQyXa_headline-4--serif",
    "headline-5": "tOQyXa_headline-5",
    "headline-5--serif": "tOQyXa_headline-5--serif",
    "headline-6": "tOQyXa_headline-6",
    "headline-6--serif": "tOQyXa_headline-6--serif",
    strike: "tOQyXa_strike",
    "weight--bold": "tOQyXa_weight--bold",
    "weight--medium": "tOQyXa_weight--medium",
    "weight--regular": "tOQyXa_weight--regular",
    "weight--semibold": "tOQyXa_weight--semibold"
  });
}]);