if (matchMedia("(min-width: 64rem)").matches) {
  document.head.append(Object.assign(document.createElement("link"), {
    rel: "preconnect",
    href: "https://assets.claude.ai"
  }));
}