# web-hunt — High-Speed Concurrent Web & Early-Signal Hunt Pipeline (v5 Beast Deep-Dig)

A fast, 4-stage parallel reconnaissance and client-side intelligence pipeline built for GitHub Actions (per-target wall-clock budget, checkpoint-saved after every stage). Inputs stay dynamic: `urls_file` / `urls_inline`, `max_parallel`, and `time_budget_minutes` are chosen at dispatch time.

## Architecture Overview

1. **Stage 1 — Multi-Layer Capture (`<= 180s` default)**
   - `curl_cffi` static fetch + Next.js `__NEXT_DATA__` / `self.__next_f.push(...)` RSC parsing
   - Inline `<script>` bodies saved to `chunks_unique/inline_*.js` so bootstrap config (e.g. `window.__HF_I18N__`) reaches the AST
   - Patchright CDP with HAR-lite response-body capture + service-worker script harvest; **automatic Camoufox fallback** (Scrapling StealthyFetcher second fallback) when CDP yields `< 10` chunks or a Cloudflare challenge is detected
   - **Katana dual-pass crawl** (pinned v1.9.0, apex scope): standard `-jc -d 3` fast pass (JS-literal endpoints, ~5× faster than headless) **merged with** headless `-d 2` pass (runtime-rendered routes) — benchmarks show neither mode alone covers both classes
   - Fast subdomains: `crt.sh` + `subfinder` in parallel (capped), dnsx-resolved wordlist brute-force (wildcard-probed, skipped on wildcard apexes), **alterx** permutations of resolved subs into the resolution pool
2. **Stage 2 — Chunk Graph BFS + Deep AST + Unpack (`<= 420s` default)**
   - **BFS expansion loop (4 hops):** download chunks → extract every URL inside → fetch those URLs → new chunks → repeat, with provenance (`chunk_manifest.jsonl`: url → parent chunk → hop → sha256)
   - Concurrent chunk downloader with SHA-256 dedup (inline chunks pre-seeded into the hash set); discovered data URLs fetched and raw-saved under `raw_responses/`
   - Node `acorn` AST (`scripts/ast_extract.mjs`): routes, `https://` template literals, env maps (including bare-hash values resolved against templates), peer model/flag arrays, `switch/case` maps, `fetch`/`axios` calls (method + body keys), first-party PostHog/StatSig proxy hosts, sourcemap refs
   - **Source-map unpacking:** confirmed public maps + inline base64 maps are unpacked (`sourcemaps_unpacked/`) and copied into the chunk set for a final AST pass
   - **webcrack** (pinned 2.16.0, top-30 clue-scored chunks, per-file timeout) unminifies/unpacks bundles before the final AST pass
   - **TruffleHog** offline filesystem scan of local chunks only (pinned v3.100.1, 60s cap, redacted output — keys are never used)
   - Structural maps filtered: pure UI/icon/nav objects dropped unless they carry an AI/model/flag/pricing/API clue
3. **Stage 3 — Active Smart Prober (`<= 480s` default)**
   - **httpx** bulk live-status pass (pinned v1.13.1, optional, PD binary resolved from tools cache — never the Python `httpx` shadow) over discovered URLs
   - **Feroxbuster** targeted recursive discovery (pinned v2.14.0, depth 2, ≤120s cap) on live API roots with a mined+curated wordlist — finds unlinked paths crawlers cannot see; hits join the probe queue
   - PostHog/StatSig replay against default endpoints **and** every custom first-party proxy host discovered in CDP/JS (e.g. `e.higgsfield.ai/decide?v=3`, `ab.chatgpt.com/v1/initialize`)
   - Env-map URL fetch + hash env values substituted into template URLs
   - Apex-aware host swaps: 2-label apex → `dev.`, `staging.`, `beta.`, `dev-api.`, `staging-api.`, `dev-edge.` (+ discovered live subdomains)
   - Zero-slop gate: consent/auth/tracking hosts (`securiti.ai`, `accounts.google.com`, `onetrust`, `cookiebot`, sentry/datadog/stripe), `sitemap*.xml`, `/assets/favicon`, and locale roots (`/ar/`, `/ko/`, …) never surface; Cloudflare-challenge `403`s are suppressed instead of flooding “auth-gated” lists; 200 JSON/manifest bodies are raw-saved with provenance
4. **Stage 4 — Inside-Out Reporting + Agent Handoff (checkpointed after every stage)**
   - `LEAKS.md` summarizes **what is inside** every `200 OK` JSON: extracted model IDs, feature-flag names, pricing/tier keys, and config fields
   - `agent_context.json` (< 2 MB): compact 200 JSON payloads + inside summaries, flag replays, genuine `401`/`405` routes, env maps + template substitutions, AST peer arrays/`switch_maps`/`api_calls`/proxy hosts, live subdomains, and chunk-to-finding mappings
   - `top_chunks/`: top ~20 chunks by model/flag/API hit density for direct agent reading

Slow/noisy engines stay **OFF**: `waymore`, `nuclei`, `feroxbuster`, `x8` (general fuzzing/full scans caused v1 timeouts). No Wayback, no diff engine — by design. TruffleHog runs only as a capped offline scan over already-downloaded chunks.

## Concurrency & Caching

- **Per-run concurrency group** (`web-hunt-${{ github.run_id }}`): trigger multiple workflow dispatches back-to-back without queuing.
- **Matrix parallelism** (`max_parallel: 10` default): every URL in `urls.txt` (or ad-hoc `urls_inline` input) runs simultaneously with race-safe `git push` retries; each target's results are pushed immediately when its job finishes.
- **Runtime-only cache** (`hunt-tools-v8`): pinned binary + browser toolchain cache stays isolated in the `tools` builder job so `hunt` runners restore only ready binaries & browsers in ~15-20s. Katana/httpx/Feroxbuster/alterx/TruffleHog/webcrack/Camoufox are all optional — any of them missing degrades one stage, never fails the job. Hunt job timeout is **45 min**, so a `time_budget_minutes=30` dispatch finishes gracefully inside it.
- **No-fail contract:** per-tool timeouts + RSS caps, checkpoint saves after Stage 1/2/4, `fail-fast: false` matrix, `if: always()` push (10 race-safe retries) + artifact + index steps. A tool failure costs findings, never the run.

## Outputs (`results/<host>/`)

- `LEAKS.md` / `REPORT.md` — human/AI summary with stage timings, Tier 1 live feeds, **inside-200-JSON summaries** (models/flags/pricing/config), Tier 2 AST/auth-gated sections, and tool status
- `leaks.json` — tiered structured findings (live feeds with inside summaries, flag replays, AST maps incl. peer arrays/api_calls/proxy hosts/templates)
- `agent_context.json` — < 2 MB agent handoff pack (see Stage 4 above)
- `top_chunks/` — compact highest-signal raw JS subset
- `context.json` — summary metadata consumed by `scripts/make_index.py`
- `chunk_manifest.jsonl` — provenance graph (every fetch: url → parent → hop → sha256)
- Raw artifacts: `ast_findings.json`, `cdp_capture.json`, `camoufox_capture.json`, `katana_urls.txt`, `httpx.jsonl`, `subfinder.txt`, `subdomains_all.txt`, `dnsx.jsonl`, `logs/`
- **Artifact-only raw pack** (in the workflow artifact, excluded from git): `chunks_unique/` (full deduped chunk set), `raw_responses/` (API/data bodies), `sourcemaps_unpacked/`, `webcrack_out/` — for deep agent follow-up without bloating the repo
