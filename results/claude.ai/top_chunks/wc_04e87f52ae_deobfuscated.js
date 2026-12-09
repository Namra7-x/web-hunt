(() => {
  const h = document.documentElement;
  const r = /^#(?:features|pricing|faq)$/;
  const c = () => requestAnimationFrame(() => {
    if (document.hidden) {
      return c();
    }
    h.classList.add("signin-sections-ready");
    const a = r.test(location.hash) && document.querySelector(location.hash);
    if (a) {
      a.scrollIntoView({
        behavior: "instant"
      });
    }
  });
  const d = () => {
    try {
      (h.getAttribute("data-ion-signin-fonts") == "cuts" ? ["anthropic-sans", "anthropic-serif"] : []).forEach(f => document.fonts.load("1em \"" + f + "\"").catch(() => {}));
      document.fonts.forEach(f => /^"?Anthropicons-Variable"?$/.test(f.family) && f.load().catch(() => {}));
    } catch {}
    c();
  };
  const l = () => {
    if (s) {
      return;
    }
    s = document.createElement("link");
    s.rel = "stylesheet";
    s.crossOrigin = "";
    s.href = "https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/sections-4ACIPKBE.css";
    s.onload = s.onerror = d;
    document.head.append(s);
  };
  const w = () => {
    if (++i > 100 || (!n || !n--) && (window.__signInBooted || i > 60)) {
      l();
    }
    if (!s) {
      setTimeout(w, 50);
    }
  };
  const k = e => {
    const y = e.key || "";
    if (!/^(?:|Shift|Control|Alt|AltGraph|Meta|CapsLock)$/.test(y)) {
      if (/^(?:.|Backspace|Delete|Enter|Unidentified|Process|Dead)$/u.test(y) && /^(?:INPUT|TEXTAREA)$/.test(e.target.tagName) && (!e.ctrlKey && !e.metaKey || y != "f")) {
        n = 10;
      } else {
        l();
      }
    }
  };
  const b = () => {
    if (window.scrollY || r.test(location.hash)) {
      return l();
    }
    ["scroll", "wheel", "touchmove", "hashchange"].forEach(e => addEventListener(e, l, {
      once: true,
      passive: true
    }));
    addEventListener("keydown", k);
    w();
  };
  let s;
  let i = 0;
  let n = 0;
  if (document.hidden) {
    addEventListener("load", l, {
      once: true
    });
  } else {
    requestAnimationFrame(() => setTimeout(b));
  }
})();