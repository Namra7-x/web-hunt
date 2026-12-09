# Web-Hunt — Maximum-Findings & Agent-Ready Overhaul Plan (v3)

> **Date:** 2026-12-09  
> **Audit Basis:** Live GitHub outputs (`origin/main` `59a8e22` — `higgsfield.ai`, `chatgpt.com`, `claude.ai`, `openai.com`, `antigravity.google`) + `scripts/hunt.py` & `scripts/ast_extract.mjs`.  
> **Goal:** Fix the 5 root-cause gaps from v2, bypass Cloudflare `403` blocks, eliminate all slop (`securiti.ai`, `sitemap-*.xml`, `403 /assets/favicon`, `closedHand` icon maps), summarize **what is actually inside** `200 OK` JSONs, and output a structured **`agent_context.json` + `top_chunks/`** handoff pack for deep AI-agent reversing.

---

## 1. Exact Bugs Observed in v2 (`59a8e22`)

1. **Inline `<script>` tags never reach AST (`scripts/hunt.py` lines 165–189):**
   - `window.__HF_I18N__` (`l10n.higgsfield.ai/...`), bootstrap hashes, and inline config objects live in inline `<script>` tags and are skipped by `ast_extract.mjs`.
2. **Broken apex host swaps (`scripts/hunt.py` lines 662–670):**
   - `prefix, rest = parts[0], parts[1:]` turns `higgsfield.ai` into `dev-higgsfield.ai` instead of `dev.higgsfield.ai`, `staging.higgsfield.ai`, `dev-api.higgsfield.ai`, `dev-edge.higgsfield.ai`.
3. **Template URLs & hash `env_maps` dropped (`scripts/ast_extract.mjs` lines 53–56, `hunt.py` line 636):**
   - `ROUTE_RE` only matches `/...`, ignoring `https://.../${var}/latest.json`.
   - `hunt.py` skips `env_maps` (`{ production: "hash", staging: "hash", testing: "hash" }`) when values are hashes instead of URLs.
4. **PostHog / StatSig replay ignores custom proxy hosts (`scripts/hunt.py` lines 597–627):**
   - Only queries `us.i.posthog.com` / `api.statsig.com`, missing custom 1st-party proxies found in JS/CDP (e.g. `e.higgsfield.ai/decide?v=3`, `ab.chatgpt.com/v1/initialize`).
5. **Cloudflare `403` + Slop flooding `LEAKS.md`:**
   - `chatgpt.com` only parsed `4` JS files (`7` chunks), then listed `403 /assets/favicon`, `403 /ar/`, `403 /am/` as "Auth-Gated Internal Routes".
   - `higgsfield.ai` buried real leaks (`l10n`, `fnf-api-gw`, `posthog`) under cookie banners (`securiti.ai`), `sitemap-ko.xml`, Google login, and React icon maps (`closedHand, pointingHand`), without showing the actual models/flags inside the JSONs.
   - `stage1_subdomains` timed out (`exit=124`, `0` subdomains).

---

## 2. New Tooling Upgrades

- **Add `Camoufox` (via `Scrapling StealthyFetcher`):** Automatic fallback when `Patchright` gets `<10` chunks or hits a Cloudflare Turnstile `403` (`chatgpt.com`, `claude.ai`).
- **Add `crt.sh` Certificate Transparency + fast `subfinder` (`-max-time 15`) + `httpx`:** Finishes in `<15s` (fixes `exit=124` timeout) and reliably discovers `e.*`, `l10n.*`, `dev-*`, `staging-*`, `edge-*`, `platform.*`.
- **Upgrade Node `acorn` AST (`scripts/ast_extract.mjs`) + optional `webcrack` / `source-map`:**
  - Parse inline `<script>` files alongside external chunks.
  - Extract peer model/flag arrays (`["gpt-5", ...]`), `switch/case` tables, `https://` template literals, `fetch`/`axios` calls (URL + method + body keys), and custom proxy hosts near `posthog`/`statsig`/`experimentation`.
- **Keep `waymore`, `nuclei`, `feroxbuster`, `x8`, `trufflehog` OFF** (zero timeouts, zero 2022 archive slop).

---

## 3. 4-Stage Pipeline Fixes

### Stage 1 — Multi-Layer Capture
- Save inline `<script>` bodies from HTML into `chunks_unique/inline_*.js`.
- Keep `curl_cffi` + Next.js `__NEXT_DATA__` / `self.__next_f.push(...)` RSC parser.
- Run `Patchright` CDP -> if chunks `< 10` or Cloudflare challenge detected, automatically run `Camoufox` (`StealthyFetcher`) fallback to unlock full SPA chunks.
- Run fast `crt.sh` + `subfinder` (`15s` cap).

### Stage 2 — 3-Hop Chunk Graph & Deep AST (`ast_extract.mjs`)
- Capture `https://` template literals and resolve `env_maps` (`production`/`staging`/`testing` hashes) against nearby template URLs.
- Extract **peer arrays** (`ArrayExpression` of 3+ strings containing model/flag/endpoint-like tokens), `switch/case` maps, and custom PostHog/StatSig/Experimentation hostnames.
- Filter `structural_maps` so pure UI/icon/nav objects (`closedHand`, `home, billing`) are dropped unless they contain at least 1 AI/model/flag/pricing/API clue.

### Stage 3 — Active Smart Prober & Noise Gate
- **Custom Proxy Flag Replay:** Replay PostHog (`phc_*`) & StatSig (`client-*`) against both default endpoints **and** every first-party API/telemetry host discovered in CDP/JS (e.g. `e.higgsfield.ai`, `ab.chatgpt.com`).
- **Apex-Aware Host Swaps:** When host is a 2-label apex (`higgsfield.ai`), probe `dev.`, `staging.`, `beta.`, `dev-api.`, `staging-api.`, `dev-edge.` + discovered subdomains.
- **Zero-Slop Gate:**
  - Exclude third-party consent/auth/tracking domains (`securiti.ai`, `accounts.google.com`, `onetrust`, `cookiebot`, `sentry`, `datadog`, `stripe`), `sitemap*.xml`, `/assets/favicon`, and locale roots (`/ar/`, `/ko/`, `/es/`).
  - Suppress `403` "Auth-Gated Internal Routes" when the host is returning global Cloudflare `403` challenges.

### Stage 4 — Inside-Out Reporting + Agent Handoff Pack (`results/<host>/`)
1. **`LEAKS.md`:**
   - **JSON Leak Summarizer:** Inspect every `200 OK` JSON (PostHog, StatSig, `l10n`, `/rest/*`, `/models`) and print **extracted model IDs, feature-flag names, pricing/tier keys, and hidden config fields** directly in `LEAKS.md` (not just raw URLs).
2. **`agent_context.json` (`< 2 MB` clean JSON for AI Agents):**
   - Full `200 OK` JSON payloads (compact), all PostHog/StatSig/`staging` flags, all genuine `401`/`405` auth-gated routes, all `env_maps` + template substitutions, all AST model/flag arrays & `switch_maps`, live subdomains, and chunk-to-finding mappings.
3. **`top_chunks/` (compact raw JS subset):**
   - Save the top ~15–20 chunks with the highest model/flag/API hit density into `results/<host>/top_chunks/` (under workflow limits) so an AI agent can read raw JS context directly without needing the full 700-chunk dump.
