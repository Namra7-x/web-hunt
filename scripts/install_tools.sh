#!/usr/bin/env bash
# Lean v3 toolchain installer: Python (curl_cffi, aiohttp, patchright, optional camoufox),
# Node (acorn, source-map), and optional prebuilt subfinder/dnsx binaries.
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

MARKER="$HOME/.cache/hunt-tools-ready-v6"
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
  echo "Cached v3 toolchain complete — zero installs needed."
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
# Camoufox is an OPTIONAL fallback (Patchright <10 chunks / Cloudflare challenge). Never fail the build on it.
if ! has_py_pkg camoufox; then
  python3 -m pip install --user camoufox >/dev/null 2>&1 || echo "WARN camoufox pip install skipped (optional)"
fi
if has_py_pkg camoufox; then
  python3 -m camoufox fetch >/dev/null 2>&1 || echo "WARN camoufox browser fetch skipped (optional fallback)"
fi
echo "::endgroup::"

echo "::group::Node packages (acorn, source-map)"
if have node && have npm; then
  if ! has_node_pkg acorn || ! has_node_pkg source-map; then
    npm --prefix "$NODE_TOOLS_DIR" install --no-save --silent acorn source-map || echo "WARN npm install"
  fi
else
  echo "WARN node/npm missing"
fi
echo "::endgroup::"

echo "::group::Optional prebuilt subfinder & dnsx"
install_pd_bin() {
  local tool="$1"
  local repo="$2"
  if have "$tool"; then
    return 0
  fi
  local url
  url=$(curl -sSfL "https://api.github.com/repos/projectdiscovery/$repo/releases/latest" 2>/dev/null \
    | jq -r '.assets[]?.browser_download_url | select(test("linux_amd64\\.zip$"; "i"))' | head -n 1 || true)
  if [ -n "$url" ] && curl -sSfL "$url" -o "/tmp/${tool}.zip"; then
    mkdir -p "/tmp/${tool}_ext"
    unzip -o -q "/tmp/${tool}.zip" -d "/tmp/${tool}_ext"
    find "/tmp/${tool}_ext" -type f -name "$tool" -exec mv {} "$TOOLS_BIN/$tool" \;
    chmod +x "$TOOLS_BIN/$tool" 2>/dev/null || true
    rm -rf "/tmp/${tool}.zip" "/tmp/${tool}_ext"
  else
    echo "WARN optional $tool download skipped"
  fi
}
install_pd_bin subfinder subfinder
install_pd_bin dnsx dnsx
echo "::endgroup::"

echo "::group::Verify v3 toolchain"
MISSING=0
for pkg in curl_cffi aiohttp patchright; do
  if has_py_pkg "$pkg"; then echo "  OK   python:$pkg"; else echo "  MISS python:$pkg"; MISSING=1; fi
done
if has_patchright_browser; then echo "  OK   patchright-chromium"; else echo "  MISS patchright-chromium"; MISSING=1; fi
if have node && has_node_pkg acorn; then echo "  OK   node:acorn"; else echo "  MISS node:acorn"; MISSING=1; fi
if have subfinder; then echo "  OK   subfinder (optional)"; else echo "  SKIP subfinder (optional)"; fi
if have dnsx; then echo "  OK   dnsx (optional)"; else echo "  SKIP dnsx (optional)"; fi
if has_py_pkg camoufox; then echo "  OK   python:camoufox (optional fallback)"; else echo "  SKIP python:camoufox (optional fallback)"; fi
echo "::endgroup::"

if [ "$MISSING" -ne 0 ]; then
  echo "::error::Required v3 tools missing."
  exit 1
fi

touch "$MARKER"
echo "v3 toolchain ready."
