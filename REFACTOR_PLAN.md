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

---

## 4. v4 Deep-Dig Addendum (implemented — owner-directed)

> **Date:** 2026-12-09 · **Constraints:** GitHub-Actions-only execution; workflow inputs stay operator-dynamic (`urls_file`/`urls_inline`, `max_parallel`, `time_budget_minutes` — defaults unchanged: 10 parallel / 20 min); **no Wayback, no diff engine**; no-fail/no-skip/no-miss robustness (optional tools degrade, checkpoints always save, per-URL push retries).

- **Stage 1:** HAR-lite response-body capture + service-worker harvest in Patchright *and* Camoufox capture scripts; **Katana** shallow headless crawl (`-d 2 -jc -jsl -kf all`, apex scope, 90 s cap) seeded with target + live subdomains.
- **Stage 2:** chunk-graph **BFS loop (4 hops)** — download → extract URLs inside chunks → fetch them (raw-saved) → repeat; provenance per fetch in `chunk_manifest.jsonl`. **Source-map unpacking** (confirmed maps + inline base64 maps → originals copied into chunk set, final AST re-run). **webcrack** pass on top-30 clue-scored chunks. **TruffleHog** offline filesystem scan (redacted, capped).
- **Stage 3:** **httpx** bulk status pass (optional) before replay/probe; 200 JSON/manifest bodies raw-saved with provenance.
- **Stage 4:** `chunk_manifest.jsonl` always written; deep-dig counts in `leaks.json`/`LEAKS.md`/`context.json` (katana URLs, unpacked sources, webcrack outputs, trufflehog findings, httpx live).
- **Workflow:** cache `hunt-tools-v7` (+ Katana cache dir); git push excludes `chunks_unique/`, `raw_responses/`, `sourcemaps_unpacked/`, `webcrack_out/`; artifact keeps the full raw pack for agents.
- **Pinned tools:** subfinder v2.17.0 · dnsx v1.3.1 · katana v1.9.0 · httpx v1.13.1 · trufflehog v3.100.1 · webcrack 2.16.0. Core-required stays Python/Node/Chromium only.
- **Verified locally:** `py_compile`, `bash -n`, sourcemap unit tests, localhost BFS smoke (chunk→linked chunk+data hops, inline-map unpack, graceful degradation with all optional tools absent).

---

## 5. v5 Beast Addendum (implemented — owner-directed)

> **Date:** 2026-12-10 · **Basis:** v4 run evidence (Perplexity unlocked deep; systematic `stage3_httpx exit=2` on all hosts; Katana 90s timeout-kills on Higgsfield/ChatGPT/Devin/Anthropic despite thousands of URLs) + 2026 crawler benchmarks (Katana standard `-jc` finds JS-literal endpoints headless misses at ~5× less time; no single mode covers both classes → dual-pass).

- **Katana dual-pass:** standard `-jc -jsl` depth 3 (60s cap) merged with headless depth 2 (90s cap), single seed (base URL), `tools/bin` binary preferred. Timeout-with-output recorded as degraded, not failed.
- **Feroxbuster v2.14.0** targeted stage: recursive depth 2 on origin + discovered API hosts only, mined+curated wordlist (~400), threads 50, per-target `--time-limit` under the run_cmd cap; 200 hits join the probe queue. Catches unlinked paths crawlers cannot see.
- **Subdomain max-coverage:** crt.sh ∥ subfinder in parallel; dnsx-resolved wordlist brute-force (wildcard-probed first, skipped on wildcard apexes); **alterx v0.1.0** permutations into the resolution pool; single dnsx live pass over the merged pool.
- **httpx shadow fix:** installer always installs pinned PD httpx into `$TOOLS_BIN` (PATH shadows ignored); runtime resolves `$TOOLS_BIN` first, validates PD banner, uses long `-list` flag.
- **Robustness:** timeout/flag/missing-dep exits for optional tools recorded as degraded (exit 0 in tables, detail preserved); TruffleHog pushed log scrubbed of raw secret values.
- **Workflow:** cache `hunt-tools-v8`; hunt job timeout **45 min** so operator-set `time_budget_minutes=30` finishes gracefully (recommended limits: budget 25–30, `max_parallel` 10). Inputs unchanged.
- **Explicitly not added:** Hakrawler (overlaps Katana standard), GoSpider (garbage-heavy + Wayback sources), OpenCrawler (vendor-claimed only), standalone ffuf (Feroxbuster covers depth), Amass (too slow for Actions), puredns/massdns (no prebuilt massdns binaries — dnsx brute covers it without a fragile C build).
- **Verified locally:** `py_compile`, `bash -n`, localhost BFS smoke, Ferox wordlist generation, graceful degradation with all optional tools absent.
