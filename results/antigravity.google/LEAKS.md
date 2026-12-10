# AI Leak Hunt Report: `antigravity.google`

- **Target:** https://antigravity.google/
- **Duration:** `2:51` (170.9s)
- **Chunks Analyzed:** 183 (`files_parsed=83`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 123.8 |
| Stage 2 (Chunks + AST) | 12.8 |
| Stage 3 (Active Prober) | 34.0 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `probe` | `https://antigravity-ide-auto-updater-974169037036.us-central1.run.app/releases` |
| 200 | `probe` | `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/releases` |
| 200 | `probe` | `https://antigravity.google/api/learning-index.json` |
| 200 | `probe` | `https://antigravity.google/api/releases.json` |
| 200 | `probe` | `https://antigravity.google/api/marketplace` |
| 200 | `probe` | `https://antigravity.google/blog/rss.xml` |
| 200 | `probe` | `https://antigravity.google/llms.txt` |
| 200 | `probe` | `https://antigravity.google/schemas/v1/learning-index.json` |
| 200 | `probe` | `https://antigravity.google/schemas/v1/releases.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://antigravity-ide-auto-updater-974169037036.us-central1.run.app/releases` — config: version
- `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/releases` — config: version
- `https://antigravity.google/api/learning-index.json` — config: schemaVersion, endpoints, url, markdownUrl
- `https://antigravity.google/api/releases.json` — models: `gemini-3.7-flash`, `gemini-3.8-flash`, `gemini-4-argon`, `gemini-4-carbon`, `gemini-4-hydrogen`, `gemini-4-neon`; config: schemaVersion, version, url
- `https://antigravity.google/api/marketplace` — models: `gemini-api`
- `https://antigravity.google/schemas/v1/learning-index.json` — config: schemaVersion, endpoints, url, markdownUrl
- `https://antigravity.google/schemas/v1/releases.json` — config: changelogUrl, schemaVersion, version, url

- **Agent handoff:** `agent_context.json` (267244 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `875` URLs (`katana_urls.txt`)
- SchemaFinder GraphQL operations in JS: `1` files (`graphql_ops.json`)
- httpx live-200 verified: `400` URLs (`httpx.jsonl`)
- Subdomain brute/alterx new: brute=`1` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `188` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Structural AST Model/Codename Maps

- `codename_slug_map` in `47a6361b836b79c1_plugin-deep-link-controller.Cq4kRTyD.js` (`firebase, gemini-api, chrome-devtools-plugin, modern-web-guidance-plugin, android-cli-plugin, flutter`)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://antigravity.google/api/newsletter/subscribe` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.3 | chunks=25 rsc=0 |
| `stage1_bruteforce` | 0 | 2.1 | new=1 |
| `stage1_alterx` | 0 | 0.4 | candidates=0 |
| `stage1_subdomains` | 0 | 13.9 | 9 found -> 3 live |
| `stage1_cdp` | 0 | 18.2 | scripts=63 xhr_json=1 |
| `stage1_katana` | 0 | 105.6 | urls=875 (std=649 headless=226) chunks=279 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=83 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=83 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_gitleaks` | 0 | 0.8 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.6 | files_with_ops=1 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 12.8 | downloaded=183 public_maps=0 |
| `stage3_httpx` | 0 | 29.9 | candidates=656 live200=400 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=1 found200=0 |
