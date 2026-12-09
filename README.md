# web-hunt — High-Speed Concurrent Web & Early-Signal Hunt Pipeline (v3)

A fast, 4-stage parallel reconnaissance and client-side intelligence pipeline built for GitHub Actions (per-target wall-clock budget, checkpoint-saved after every stage).

## Architecture Overview

1. **Stage 1 — Multi-Layer Capture (<= 180s default)**
   - `curl_cffi` static fetch + Next.js `__NEXT_DATA__` / `self.__next_f.push(...)` RSC parsing
   - Inline `<script>` bodies saved to `chunks_unique/inline_*.js` so bootstrap config (e.g. `window.__HF_I18N__`) reaches the AST
   - Patchright CDP (XHR/fetch capture + script/inline harvest); **automatic Camoufox fallback** (Scrapling StealthyFetcher second fallback) when CDP yields `< 10` chunks or a Cloudflare challenge is detected
   - Fast subdomains: `crt.sh` Certificate Transparency (12s cap) + `subfinder -max-time 1 -timeout 5` under a hard 15s `run_cmd` cap + capped `dnsx` — no more stage timeouts
2. **Stage 2 — Chunk Graph + Deep AST (`<= 420s` default)**
   - Concurrent chunk downloader with SHA-256 dedup (inline chunks pre-seeded into the hash set)
   - Node `acorn` AST (`scripts/ast_extract.mjs`): routes, `https://` template literals, env maps (including bare-hash values resolved against templates), peer model/flag arrays, `switch/case` maps, `fetch`/`axios` calls (method + body keys), first-party PostHog/StatSig proxy hosts, sourcemap refs
   - Structural maps filtered: pure UI/icon/nav objects dropped unless they carry an AI/model/flag/pricing/API clue
3. **Stage 3 — Active Smart Prober (`<= 480s` default)**
   - PostHog/StatSig replay against default endpoints **and** every custom first-party proxy host discovered in CDP/JS (e.g. `e.higgsfield.ai/decide?v=3`, `ab.chatgpt.com/v1/initialize`)
   - Env-map URL fetch + hash env values substituted into template URLs
   - Apex-aware host swaps: 2-label apex → `dev.`, `staging.`, `beta.`, `dev-api.`, `staging-api.`, `dev-edge.` (+ discovered live subdomains)
   - Zero-slop gate: consent/auth/tracking hosts (`securiti.ai`, `accounts.google.com`, `onetrust`, `cookiebot`, sentry/datadog/stripe), `sitemap*.xml`, `/assets/favicon`, and locale roots (`/ar/`, `/ko/`, …) never surface; Cloudflare-challenge `403`s are suppressed instead of flooding “auth-gated” lists
4. **Stage 4 — Inside-Out Reporting + Agent Handoff (checkpointed after every stage)**
   - `LEAKS.md` summarizes **what is inside** every `200 OK` JSON: extracted model IDs, feature-flag names, pricing/tier keys, and config fields
   - `agent_context.json` (< 2 MB): compact 200 JSON payloads + inside summaries, flag replays, genuine `401`/`405` routes, env maps + template substitutions, AST peer arrays/`switch_maps`/`api_calls`/proxy hosts, live subdomains, and chunk-to-finding mappings
   - `top_chunks/`: top ~20 chunks by model/flag/API hit density for direct agent reading

Slow/noisy engines (`waymore`, `nuclei`, `feroxbuster`, `x8`, `trufflehog`) stay **OFF** in v3.

## Concurrency & Caching

- **Per-run concurrency group** (`web-hunt-${{ github.run_id }}`): trigger multiple workflow dispatches back-to-back without queuing.
- **Matrix parallelism** (`max_parallel: 10` default): every URL in `urls.txt` (or ad-hoc `urls_inline` input) runs simultaneously with race-safe `git push` retries; each target's results are pushed immediately when its job finishes.
- **Runtime-only cache** (`hunt-tools-v6`): Go/binary + browser toolchain cache stays isolated in the `tools` builder job so `hunt` runners restore only ready binaries & browsers in ~15-20s. Camoufox is an optional fallback — its absence never fails the build.

## Outputs (`results/<host>/`)

- `LEAKS.md` / `REPORT.md` — human/AI summary with stage timings, Tier 1 live feeds, **inside-200-JSON summaries** (models/flags/pricing/config), Tier 2 AST/auth-gated sections, and tool status
- `leaks.json` — tiered structured findings (live feeds with inside summaries, flag replays, AST maps incl. peer arrays/api_calls/proxy hosts/templates)
- `agent_context.json` — < 2 MB agent handoff pack (see Stage 4 above)
- `top_chunks/` — compact highest-signal raw JS subset
- `context.json` — summary metadata consumed by `scripts/make_index.py`
- Raw artifacts: `ast_findings.json`, `cdp_capture.json`, `camoufox_capture.json`, `subfinder.txt`, `subdomains_all.txt`, `dnsx.jsonl`, `chunks_unique/` (not pushed), `logs/`
