#!/usr/bin/env bash
# Lean v6 toolchain installer: Python (curl_cffi, aiohttp, patchright, optional camoufox),
# Node (acorn, source-map, webcrack, retire, schemafinder), and pinned optional binaries
# (subfinder, dnsx, katana, httpx, trufflehog, gitleaks, nuclei, osv-scanner, feroxbuster, alterx).
# Core-required: curl_cffi/aiohttp/patchright(+chromium)/acorn. Everything else degrades to SKIP, never fails.
set -uo pipefail

export TOOLS_BIN="$HOME/tools/bin"
export NODE_TOOLS_DIR="$HOME/tools/node"
export PYTHONUSERBASE="$HOME/.local"
mkdir -p "$TOOLS_BIN" "$NODE_TOOLS_DIR" "$HOME/.local/bin" "$HOME/.cache"

export PATH="$TOOLS_BIN:$HOME/.local/bin:$PATH"
export NODE_PATH="$NODE_TOOLS_DIR/node_modules${NODE_PATH:+:$NODE_PATH}"

if [ -n "${GITHUB_PATH:-}" ]; then
  {
    echo "$TOOLS_BIN"
    echo "$HOME/.local/bin"
  } >> "$GITHUB_PATH"
fi

if [ -n "${GITHUB_ENV:-}" ]; then
  echo "NODE_PATH=$NODE_TOOLS_DIR/node_modules" >> "$GITHUB_ENV"
fi

MARKER="$HOME/.cache/hunt-tools-ready-v11"
have() { command -v "$1" >/dev/null 2>&1; }

has_py_pkg() {
  python3 -c "import $1" >/dev/null 2>&1
}

has_patchright_browser() {
  [ -n "$(find "$HOME/.cache/ms-playwright" -type f -name "chrome" 2>/dev/null | head -n 1)" ]
}

has_node_pkg() {
  node -e "require('$1')" >/dev/null 2>&1
}

all_present() {
  has_py_pkg curl_cffi || return 1
  has_py_pkg aiohttp || return 1
  has_py_pkg patchright || return 1
  has_patchright_browser || return 1
  have node || return 1
  has_node_pkg acorn || return 1
  return 0
}

if [ -f "$MARKER" ] && all_present; then
  echo "Cached v4 toolchain complete — zero installs needed."
  exit 0
fi

echo "::group::System deps"
if ! have jq || ! have unzip || ! have curl; then
  sudo apt-get update -qq || true
  sudo apt-get install -y -qq jq unzip curl ca-certificates >/dev/null 2>&1 || true
fi
echo "::endgroup::"

echo "::group::Python packages (curl_cffi, aiohttp, patchright, camoufox-optional)"
python3 -m pip install --user --upgrade pip >/dev/null 2>&1 || true
has_py_pkg curl_cffi || python3 -m pip install --user curl_cffi
has_py_pkg aiohttp || python3 -m pip install --user aiohttp
has_py_pkg patchright || python3 -m pip install --user patchright
if has_py_pkg patchright && ! has_patchright_browser; then
  python3 -m patchright install chromium || patchright install chromium || true
  python3 -m patchright install-deps chromium >/dev/null 2>&1 || true
fi
# Scrapy + Scrapling are OPTIONAL secondary crawl/parse tools (never fail the build).
has_py_pkg scrapy || python3 -m pip install --user scrapy >/dev/null 2>&1 || echo "WARN scrapy pip install skipped (optional)"
has_py_pkg waymore || python3 -m pip install --user waymore >/dev/null 2>&1 || echo "WARN waymore pip install skipped (optional)"
has_py_pkg scrapling || python3 -m pip install --user scrapling >/dev/null 2>&1 || echo "WARN scrapling pip install skipped (optional)"
# Camoufox is an OPTIONAL fallback (Patchright <10 chunks / Cloudflare challenge). Never fail the build on it.
if ! has_py_pkg camoufox; then
  python3 -m pip install --user camoufox >/dev/null 2>&1 || echo "WARN camoufox pip install skipped (optional)"
fi
if has_py_pkg camoufox; then
  python3 -m camoufox fetch >/dev/null 2>&1 || echo "WARN camoufox browser fetch skipped (optional fallback)"
fi
echo "::endgroup::"

echo "::group::Node packages (core: acorn, source-map, webcrack@2.16.0; optional: retire@6.1.2, schemafinder)"
# Installs are SPLIT per package group on purpose: one bad/absent optional package must never
# take down the core (v6 first run: schemafinder is NOT published on npm -> whole install failed -> acorn MISS).
npm_try() {
  # No --silent: npm errors must be visible in the CI log for diagnosis.
  npm --prefix "$NODE_TOOLS_DIR" install --no-save --force --ignore-scripts --fetch-retries 3 --fetch-timeout 60000 "$@"
}
npm_pkg() {
  # $1=name $2=version|latest — try registry name, then direct tarball, then mirror registry.
  local name="$1" ver="${2:-latest}" tb=""
  npm_try "${name}@${ver}" && return 0
  echo "WARN npm ${name}@${ver} failed — trying direct tarball"
  tb=$(curl -sSfL "https://registry.npmjs.org/${name}/${ver}" 2>/dev/null | jq -r '.dist.tarball' 2>/dev/null || true)
  [ -n "$tb" ] && [ "$tb" != "null" ] && npm_try "$tb" && return 0
  echo "WARN npm ${name} tarball failed — trying mirror registry"
  npm --prefix "$NODE_TOOLS_DIR" install --no-save --force --ignore-scripts --fetch-retries 3 --registry https://registry.npmmirror.com "${name}@${ver}" && return 0
  return 1
}
if have node && have npm; then
  echo "node $(node --version 2>/dev/null) npm $(npm --version 2>/dev/null) registry $(npm config get registry 2>/dev/null)"
  # A stale lockfile in a restored cache can poison every later install (v9 incident:
  # lock referencing the phantom npm 'schemafinder' made even core installs fail). Drop it.
  rm -f "$NODE_TOOLS_DIR/package-lock.json" "$NODE_TOOLS_DIR/npm-shrinkwrap.json" "$NODE_TOOLS_DIR/node_modules/.package-lock.json"
  npm cache clean --force >/dev/null 2>&1 || true
  if ! has_node_pkg acorn || ! has_node_pkg source-map || [ ! -x "$NODE_TOOLS_DIR/node_modules/.bin/webcrack" ]; then
    # Per-package installs: one failure blocks nothing else.
    npm_pkg acorn latest || echo "WARN npm acorn install failed"
    npm_pkg source-map latest || echo "WARN npm source-map install failed"
    npm_pkg webcrack 2.16.0 || echo "WARN npm webcrack install failed"
    if ! has_node_pkg acorn; then
      # Nuclear recovery: wipe the whole node_modules tree and reinstall core from scratch.
      echo "WARN node_modules unhealthy — clean reinstall of core packages"
      rm -rf "$NODE_TOOLS_DIR/node_modules" "$NODE_TOOLS_DIR/package-lock.json"
      npm_pkg acorn latest || echo "WARN npm acorn clean-reinstall failed"
      npm_pkg source-map latest || echo "WARN npm source-map clean-reinstall failed"
      npm_pkg webcrack 2.16.0 || echo "WARN npm webcrack clean-reinstall failed"
    fi
  fi
  if [ ! -x "$NODE_TOOLS_DIR/node_modules/.bin/retire" ]; then
    npm_pkg retire 6.1.2 || npm_pkg retire latest || echo "WARN npm retire install skipped (optional)"
  fi
  if [ ! -x "$NODE_TOOLS_DIR/node_modules/.bin/schemafinder" ]; then
    # schemafinder is not on npm; install from GitHub tarball (bin field links .bin/schemafinder).
    npm_try "https://codeload.github.com/abidakun1/SchemaFinder/tar.gz/refs/heads/main" || echo "WARN schemafinder install skipped (optional)"
  fi
else
  echo "WARN node/npm missing"
fi
echo "::endgroup::"

echo "::group::Optional pinned PD binaries (subfinder, dnsx, katana, httpx)"
install_pd_bin() {
  local tool="$1"
  local repo="$2"
  local tag="${3:-}"
  # Skip only when OUR pinned binary already sits in TOOLS_BIN. A same-named binary elsewhere
  # on PATH (e.g. Python's `httpx` CLI on GH runners) must NOT shadow the PD tool.
  if [ -x "$TOOLS_BIN/$tool" ]; then
    return 0
  fi
  local api_url="https://api.github.com/repos/projectdiscovery/$repo/releases/latest"
  [ -n "$tag" ] && api_url="https://api.github.com/repos/projectdiscovery/$repo/releases/tags/$tag"
  local url=""
  url=$(curl -sSfL "$api_url" 2>/dev/null \
    | jq -r --arg t "$tool" '.assets[]?.browser_download_url | select(test("linux_amd64\\.zip$"; "i")) | select(test($t; "i"))' | head -n 1 || true)
  if [ -z "$url" ]; then
    url=$(curl -sSfL "$api_url" 2>/dev/null \
      | jq -r '.assets[]?.browser_download_url | select(test("linux_amd64\\.zip$"; "i"))' | head -n 1 || true)
  fi
  if [ -n "$url" ] && curl -sSfL "$url" -o "/tmp/${tool}.zip"; then
    mkdir -p "/tmp/${tool}_ext"
    unzip -o -q "/tmp/${tool}.zip" -d "/tmp/${tool}_ext"
    find "/tmp/${tool}_ext" -type f -name "$tool" -exec mv {} "$TOOLS_BIN/$tool" \;
    chmod +x "$TOOLS_BIN/$tool" 2>/dev/null || true
    rm -rf "/tmp/${tool}.zip" "/tmp/${tool}_ext"
  else
    echo "WARN optional $tool download skipped (pinned tag: ${tag:-latest})"
  fi
}
install_pd_bin subfinder subfinder v2.17.0
install_pd_bin dnsx dnsx v1.3.1
install_pd_bin katana katana v1.9.0
install_pd_bin httpx httpx v1.13.1
install_pd_bin alterx alterx v0.1.0
install_pd_bin nuclei nuclei v3.11.1
install_pd_bin urlfinder urlfinder v0.0.3
install_pd_bin jsluice jsluice
echo "::endgroup::"

echo "::group::Optional feroxbuster (pinned v2.14.0)"
if [ ! -x "$TOOLS_BIN/feroxbuster" ]; then
  FX_URL=$(curl -sSfL "https://api.github.com/repos/epi052/feroxbuster/releases/tags/v2.14.0" 2>/dev/null \
    | jq -r '.assets[]?.browser_download_url | select(test("x86_64-linux-feroxbuster\\.zip$"; "i"))' | head -n 1 || true)
  if [ -n "$FX_URL" ] && curl -sSfL "$FX_URL" -o /tmp/feroxbuster.zip; then
    mkdir -p /tmp/feroxbuster_ext
    unzip -o -q /tmp/feroxbuster.zip -d /tmp/feroxbuster_ext
    find /tmp/feroxbuster_ext -type f -name feroxbuster -exec mv {} "$TOOLS_BIN/feroxbuster" \; 2>/dev/null || true
    chmod +x "$TOOLS_BIN/feroxbuster" 2>/dev/null || true
    rm -rf /tmp/feroxbuster.zip /tmp/feroxbuster_ext
  else
    echo "WARN optional feroxbuster download skipped"
  fi
fi
echo "::endgroup::"

echo "::group::Optional trufflehog (pinned v3.100.1)"
if [ ! -x "$TOOLS_BIN/trufflehog" ]; then
  TH_URL=$(curl -sSfL "https://api.github.com/repos/trufflesecurity/trufflehog/releases/tags/v3.100.1" 2>/dev/null \
    | jq -r '.assets[]?.browser_download_url | select(test("linux_amd64\\.tar\\.gz$"; "i"))' | head -n 1 || true)
  if [ -n "$TH_URL" ] && curl -sSfL "$TH_URL" -o /tmp/trufflehog.tar.gz; then
    mkdir -p /tmp/trufflehog_ext
    tar -xzf /tmp/trufflehog.tar.gz -C /tmp/trufflehog_ext 2>/dev/null || true
    find /tmp/trufflehog_ext -type f -name trufflehog -exec mv {} "$TOOLS_BIN/trufflehog" \; 2>/dev/null || true
    chmod +x "$TOOLS_BIN/trufflehog" 2>/dev/null || true
    rm -rf /tmp/trufflehog.tar.gz /tmp/trufflehog_ext
  else
    echo "WARN optional trufflehog download skipped"
  fi
fi
echo "::endgroup::"

echo "::group::Optional gitleaks (pinned v8.30.1)"
if [ ! -x "$TOOLS_BIN/gitleaks" ]; then
  GL_URL=$(curl -sSfL "https://api.github.com/repos/gitleaks/gitleaks/releases/tags/v8.30.1" 2>/dev/null \
    | jq -r '.assets[]?.browser_download_url | select(test("linux_x64\\.tar\\.gz$"; "i"))' | head -n 1 || true)
  if [ -n "$GL_URL" ] && curl -sSfL "$GL_URL" -o /tmp/gitleaks.tar.gz; then
    mkdir -p /tmp/gitleaks_ext
    tar -xzf /tmp/gitleaks.tar.gz -C /tmp/gitleaks_ext 2>/dev/null || true
    find /tmp/gitleaks_ext -type f -name gitleaks -exec mv {} "$TOOLS_BIN/gitleaks" \; 2>/dev/null || true
    chmod +x "$TOOLS_BIN/gitleaks" 2>/dev/null || true
    rm -rf /tmp/gitleaks.tar.gz /tmp/gitleaks_ext
  else
    echo "WARN optional gitleaks download skipped"
  fi
fi
echo "::endgroup::"

echo "::group::Optional osv-scanner (pinned v2.7.1)"
if [ ! -x "$TOOLS_BIN/osv-scanner" ]; then
  OSV_URL=$(curl -sSfL "https://api.github.com/repos/google/osv-scanner/releases/tags/v2.7.1" 2>/dev/null \
    | jq -r '.assets[]?.browser_download_url | select(test("osv-scanner_linux_amd64$"; "i"))' | head -n 1 || true)
  if [ -n "$OSV_URL" ] && curl -sSfL "$OSV_URL" -o "$TOOLS_BIN/osv-scanner"; then
    chmod +x "$TOOLS_BIN/osv-scanner" 2>/dev/null || true
  else
    echo "WARN optional osv-scanner download skipped"
    rm -f "$TOOLS_BIN/osv-scanner"
  fi
fi
echo "::endgroup::"

echo "::group::Optional DeepScope binaries (gau, gospider, amass)"
install_gh_bin() {
  local tool="$1" repo="$2" tag="$3" pat="$4"
  [ -x "$TOOLS_BIN/$tool" ] && return 0
  local url=""
  url=$(curl -sSfL "https://api.github.com/repos/$repo/releases/tags/$tag" 2>/dev/null \
    | jq -r --arg p "$pat" '.assets[]?.browser_download_url | select(test($p; "i"))' | head -n 1 || true)
  if [ -z "$url" ]; then echo "WARN optional $tool asset not found ($repo $tag)"; return 0; fi
  local ext="${url##*.}"
  if [ "$ext" = "gz" ] || [ "$ext" = "tgz" ] || [[ "$url" == *tar.gz ]]; then
    curl -sSfL "$url" -o "/tmp/${tool}.tar.gz" && mkdir -p "/tmp/${tool}_ext" \
      && tar -xzf "/tmp/${tool}.tar.gz" -C "/tmp/${tool}_ext" 2>/dev/null || true
  else
    curl -sSfL "$url" -o "/tmp/${tool}.zip" && mkdir -p "/tmp/${tool}_ext" \
      && unzip -o -q "/tmp/${tool}.zip" -d "/tmp/${tool}_ext" 2>/dev/null || true
  fi
  find "/tmp/${tool}_ext" -type f -name "$tool" -exec mv {} "$TOOLS_BIN/$tool" \; 2>/dev/null || true
  chmod +x "$TOOLS_BIN/$tool" 2>/dev/null || true
  [ -x "$TOOLS_BIN/$tool" ] || echo "WARN optional $tool install skipped"
  rm -rf "/tmp/${tool}.tar.gz" "/tmp/${tool}.zip" "/tmp/${tool}_ext"
}
install_gh_bin gospider jaeles-project/gospider v1.1.0 "linux_amd64\\.tar\\.gz$"
install_gh_bin amass owasp-amass/amass v4.2.0 "linux_amd64\\.zip$"
echo "::endgroup::"

echo "::group::Optional go-built tools (assetfinder, waybackurls) + linkfinder script"
export GOPATH="$HOME/go"
if have go; then
  [ -x "$TOOLS_BIN/assetfinder" ] || GOFLAGS=-mod=mod GOBIN="$TOOLS_BIN" go install github.com/tomnomnom/assetfinder@latest >/dev/null 2>&1 || echo "WARN assetfinder go install skipped (optional)"
  [ -x "$TOOLS_BIN/waybackurls" ] || GOFLAGS=-mod=mod GOBIN="$TOOLS_BIN" go install github.com/tomnomnom/waybackurls@latest >/dev/null 2>&1 || echo "WARN waybackurls go install skipped (optional)"
else
  echo "WARN go toolchain missing — assetfinder/waybackurls skipped (optional)"
fi
chmod +x "$TOOLS_BIN/assetfinder" "$TOOLS_BIN/waybackurls" 2>/dev/null || true
[ -f "$TOOLS_BIN/linkfinder.py" ] || curl -sSfL "https://raw.githubusercontent.com/edovinn/linkfinder/master/linkfinder.py" -o "$TOOLS_BIN/linkfinder.py" 2>/dev/null || echo "WARN linkfinder script download skipped (optional)"
echo "::endgroup::"

echo "::group::Verify v6 toolchain"
MISSING=0
for pkg in curl_cffi aiohttp patchright; do
  if has_py_pkg "$pkg"; then echo "  OK   python:$pkg"; else echo "  MISS python:$pkg"; MISSING=1; fi
done
if has_patchright_browser; then echo "  OK   patchright-chromium"; else echo "  MISS patchright-chromium"; MISSING=1; fi
if have node && has_node_pkg acorn; then echo "  OK   node:acorn"; else echo "  WARN node:acorn missing — pipeline degrades (regex JS follow), NOT fatal"; fi
if have subfinder; then echo "  OK   subfinder (optional)"; else echo "  SKIP subfinder (optional)"; fi
if have dnsx; then echo "  OK   dnsx (optional)"; else echo "  SKIP dnsx (optional)"; fi
if have katana; then echo "  OK   katana (optional)"; else echo "  SKIP katana (optional)"; fi
if have httpx; then echo "  OK   httpx (optional)"; else echo "  SKIP httpx (optional)"; fi
if [ -x "$TOOLS_BIN/alterx" ]; then echo "  OK   alterx (optional)"; else echo "  SKIP alterx (optional)"; fi
if [ -x "$TOOLS_BIN/feroxbuster" ]; then echo "  OK   feroxbuster (optional)"; else echo "  SKIP feroxbuster (optional)"; fi
if have trufflehog; then echo "  OK   trufflehog (optional)"; else echo "  SKIP trufflehog (optional)"; fi
if [ -x "$NODE_TOOLS_DIR/node_modules/.bin/webcrack" ]; then echo "  OK   webcrack (optional)"; else echo "  SKIP webcrack (optional)"; fi
if [ -x "$TOOLS_BIN/gitleaks" ]; then echo "  OK   gitleaks (optional)"; else echo "  SKIP gitleaks (optional)"; fi
if [ -x "$TOOLS_BIN/nuclei" ]; then echo "  OK   nuclei (optional)"; else echo "  SKIP nuclei (optional)"; fi
if [ -x "$TOOLS_BIN/osv-scanner" ]; then echo "  OK   osv-scanner (optional)"; else echo "  SKIP osv-scanner (optional)"; fi
if [ -x "$NODE_TOOLS_DIR/node_modules/.bin/retire" ]; then echo "  OK   retire (optional)"; else echo "  SKIP retire (optional)"; fi
if [ -x "$NODE_TOOLS_DIR/node_modules/.bin/schemafinder" ]; then echo "  OK   schemafinder (optional)"; else echo "  SKIP schemafinder (optional)"; fi
if has_py_pkg camoufox; then echo "  OK   python:camoufox (optional fallback)"; else echo "  SKIP python:camoufox (optional fallback)"; fi
for t in gospider amass assetfinder waybackurls urlfinder jsluice; do
  if [ -x "$TOOLS_BIN/$t" ]; then echo "  OK   $t (optional)"; else echo "  SKIP $t (optional)"; fi
done
if [ -f "$TOOLS_BIN/linkfinder.py" ]; then echo "  OK   linkfinder.py (optional)"; else echo "  SKIP linkfinder.py (optional)"; fi
if has_py_pkg scrapy; then echo "  OK   python:scrapy (optional)"; else echo "  SKIP python:scrapy (optional)"; fi
if has_py_pkg scrapling; then echo "  OK   python:scrapling (optional)"; else echo "  SKIP python:scrapling (optional)"; fi
if has_py_pkg waymore; then echo "  OK   python:waymore (optional)"; else echo "  SKIP python:waymore (optional)"; fi
echo "::endgroup::"

if [ "$MISSING" -ne 0 ]; then
  echo "::error::Required v6 tools missing."
  exit 1
fi

touch "$MARKER"
echo "v6 toolchain ready."
