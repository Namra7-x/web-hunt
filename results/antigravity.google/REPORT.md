# AI Leak Hunt Report: `antigravity.google`

- **Target:** https://antigravity.google/
- **Duration:** `1:52` (111.7s)
- **Chunks Analyzed:** 186 (`files_parsed=83`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 54.1 |
| Stage 2 (Chunks + AST) | 31.4 |
| Stage 3 (Active Prober) | 26.1 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `probe` | `https://antigravity-ide-auto-updater-974169037036.us-central1.run.app/releases` |
| 200 | `probe` | `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/releases` |
| 200 | `probe` | `https://antigravity.google/api/learning-index.json` |
| 200 | `probe` | `https://antigravity.google/api/marketplace` |
| 200 | `probe` | `https://antigravity.google/api/releases.json` |
| 200 | `probe` | `https://antigravity.google/blog/rss.xml` |
| 200 | `probe` | `https://antigravity.google/llms.txt` |
| 200 | `probe` | `https://antigravity.google/schemas/v1/releases.json` |
| 200 | `probe` | `https://antigravity.google/schemas/v1/learning-index.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://antigravity-ide-auto-updater-974169037036.us-central1.run.app/releases` — config: version
- `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/releases` — config: version
- `https://antigravity.google/api/learning-index.json` — config: schemaVersion, endpoints, url, markdownUrl
- `https://antigravity.google/api/marketplace` — models: `gemini-api`
- `https://antigravity.google/api/releases.json` — models: `gemini-3.7-flash`, `gemini-3.8-flash`, `gemini-4-argon`, `gemini-4-carbon`, `gemini-4-hydrogen`, `gemini-4-neon`; config: schemaVersion, version, url
- `https://antigravity.google/schemas/v1/releases.json` — config: changelogUrl, schemaVersion, version, url
- `https://antigravity.google/schemas/v1/learning-index.json` — config: schemaVersion, endpoints, url, markdownUrl

- **Agent handoff:** `agent_context.json` (266764 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `872` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `4` files (in chunks as `wc_*.js`)
- httpx live-200 verified: `396` URLs (`httpx.jsonl`)
- Subdomain brute/alterx new: brute=`2` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `191` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Structural AST Model/Codename Maps

- `codename_slug_map` in `47a6361b836b79c1_plugin-deep-link-controller.Cq4kRTyD.js` (`firebase, gemini-api, chrome-devtools-plugin, modern-web-guidance-plugin, android-cli-plugin, flutter`)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://antigravity.google/api/newsletter/subscribe` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.7 | chunks=25 rsc=0 |
| `stage1_cdp` | 0 | 15.7 | scripts=65 xhr_json=1 |
| `stage1_bruteforce` | 0 | 1.6 | new=2 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 18.3 | degraded(rc=124 subfinder timeout): 2 found -> 2 live |
| `stage1_katana` | 0 | 35.8 | urls=872 (std=646 headless=226) chunks=278 |
| `stage2_ast` | 0 | 0.4 | parsed=79 routes=6 sdks=0 maps=1 |
| `stage2_ast` | 0 | 0.4 | parsed=79 routes=6 sdks=0 maps=1 |
| `stage2_webcrack` | 0 | 12.3 | outputs=4 |
| `stage2_ast` | 0 | 0.4 | parsed=83 routes=6 sdks=0 maps=1 |
| `stage2_trufflehog` | 0 | 1.6 | findings=0 |
| `stage2_chunks` | 0 | 31.4 | downloaded=182 public_maps=0 |
| `stage3_httpx` | 0 | 21.3 | candidates=652 live200=396 |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=1 found200=0 |
