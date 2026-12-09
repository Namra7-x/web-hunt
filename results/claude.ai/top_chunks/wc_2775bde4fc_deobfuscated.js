(function () {
  function e(e) {
    var f = String(e.filename);
    var o = location.origin;
    if (e.error instanceof SyntaxError && !/JSON/.test(e.message) && (f.indexOf("https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/") === 0 || f.indexOf(o + "https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/") === 0)) {
      var r = document.getElementById("js-cannot-start");
      r.textContent = "This page can’t be shown because your browser or device software is out of date.";
      r.lang = "en";
      r.dir = "ltr";
      r.hidden = false;
    }
  }
  if (typeof Array.fromAsync != "function") {
    addEventListener("error", e);
  }
})();