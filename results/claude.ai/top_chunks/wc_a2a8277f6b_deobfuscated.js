"use strict";

(() => {
  var u = /(linux|x11)/i;
  var m = /(android|cros)/i;
  function a(t) {
    return u.test(t) && !m.test(t);
  }
  var f = "persisted.interface-font";
  var b = "dframe-store";
  function c(t) {
    let e = t.getItem(f) ?? /"interfaceFont":"([^"]*)"/.exec(t.getItem(b) ?? "")?.[1];
    if (e === "system" || e === "dyslexic" || e === "atkinson") {
      return e;
    } else {
      return null;
    }
  }
  var p = 3000;
  if (/windows/i.test(navigator.userAgent)) {
    document.documentElement.setAttribute("data-cds-windows", "");
  }
  if (a(navigator.userAgent)) {
    document.documentElement.setAttribute("data-cds-linux", "");
  }
  function i(t, e) {
    let n = document.createElement("link");
    n.rel = t;
    n.crossOrigin = "";
    n.href = e;
    return n;
  }
  function l(t) {
    if (t !== undefined) {
      let e = i("preload", t);
      e.as = "font";
      e.type = "font/woff2";
      document.head.append(e);
    }
  }
  try {
    let t = window.__ml_hop_pending === true ? null : c(localStorage);
    let e = document.documentElement;
    if (t === "anthropic") {
      e.setAttribute("data-font", "anthropic");
      l("");
    } else if (t !== null) {
      e.setAttribute("data-font", "system");
      let n;
      if (t === "dyslexic") {
        e.setAttribute("data-dyslexic-font", "");
        n = "https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/cf5d8819d-D7oQwCA_.woff2";
      } else if (t === "atkinson") {
        e.setAttribute("data-atkinson-font", "");
        n = "https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/c99400209-BuyVa9gS.woff2";
      } else {
        e.setAttribute("data-system-font", "");
      }
      l(n);
      let s = "https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/saved-font-U6YXE4KB.css";
      let o = i("stylesheet", s);
      o.setAttribute("blocking", "render");
      let d = setTimeout(() => {
        o.remove();
        let r = i("stylesheet", s);
        r.media = "print";
        r.onload = () => {
          r.media = "all";
        };
        document.head.append(r);
      }, p);
      o.onload = () => clearTimeout(d);
      document.head.append(o);
    }
  } catch {}
})();