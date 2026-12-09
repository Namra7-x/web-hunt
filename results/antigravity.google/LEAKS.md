# AI Leak Hunt Report: `antigravity.google`

- **Target:** https://antigravity.google/
- **Duration:** `1:39` (98.7s)
- **Chunks Analyzed:** 173 (`files_parsed=72`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 62.2 |
| Stage 2 (Chunks + AST) | 32.5 |
| Stage 3 (Active Prober) | 3.8 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `probe` | `https://antigravity-ide-auto-updater-974169037036.us-central1.run.app/releases` |
| 200 | `probe` | `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/releases` |
| 200 | `probe` | `https://antigravity.google/api/learning-index.json` |
| 200 | `probe` | `https://antigravity.google/api/releases.json` |
| 200 | `probe` | `https://antigravity.google/blog/rss.xml` |
| 200 | `probe` | `https://antigravity.google/llms.txt` |
| 200 | `probe` | `https://antigravity.google/schemas/v1/learning-index.json` |
| 200 | `probe` | `https://antigravity.google/schemas/v1/releases.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://antigravity-ide-auto-updater-974169037036.us-central1.run.app/releases` — config: version
- `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/releases` — config: version
- `https://antigravity.google/api/learning-index.json` — config: schemaVersion, endpoints, url, markdownUrl
- `https://antigravity.google/api/releases.json` — models: `gemini-3.7-flash`, `gemini-3.8-flash`, `gemini-4-argon`, `gemini-4-carbon`, `gemini-4-hydrogen`, `gemini-4-neon`; config: schemaVersion, version, url
- `https://antigravity.google/schemas/v1/learning-index.json` — config: schemaVersion, endpoints, url, markdownUrl
- `https://antigravity.google/schemas/v1/releases.json` — config: changelogUrl, schemaVersion, version, url

- **Agent handoff:** `agent_context.json` (189981 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `388` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `2` files (in chunks as `wc_*.js`)
- Provenance/raw graph: `178` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://antigravity.google/api/newsletter/subscribe` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.7 | chunks=25 rsc=0 |
| `stage1_cdp` | 0 | 15.4 | scripts=65 xhr_json=1 |
| `stage1_subdomains` | 124 | 27.4 | 0 found -> 0 live |
| `stage1_katana` | 0 | 34.8 | urls=388 chunks=251 |
| `stage2_ast` | 0 | 0.8 | parsed=70 routes=5 sdks=0 maps=0 |
| `stage2_ast` | 0 | 0.4 | parsed=70 routes=5 sdks=0 maps=0 |
| `stage2_webcrack` | 0 | 13.3 | outputs=2 |
| `stage2_ast` | 0 | 0.8 | parsed=72 routes=5 sdks=0 maps=0 |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_chunks` | 0 | 32.5 | downloaded=171 public_maps=0 |
| `stage3_httpx` | 2 | 0.4 | candidates=520 live200=0 |
