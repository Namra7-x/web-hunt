(() => {
  const l = () => {
    const s = document.createElement("script");
    s.type = "module";
    s.crossOrigin = "";
    s.setAttribute("data-signin-sections-script", "");
    s.src = "https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/sections-BjQoIaUq.js";
    s.onerror = () => dispatchEvent(new Event("signin:sections-failed"));
    document.body.append(s);
  };
  const i = () => {
    if (window.requestIdleCallback) {
      requestIdleCallback(l, {
        timeout: 2000
      });
    } else {
      setTimeout(l, 200);
    }
  };
  if (document.hidden) {
    addEventListener("load", i, {
      once: true
    });
  } else {
    requestAnimationFrame(() => setTimeout(i));
  }
})();