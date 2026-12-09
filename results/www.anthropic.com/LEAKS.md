# AI Leak Hunt Report: `www.anthropic.com`

- **Target:** https://www.anthropic.com/
- **Duration:** `3:01` (180.6s)
- **Chunks Analyzed:** 97 (`files_parsed=76`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 112.7 |
| Stage 2 (Chunks + AST) | 60.7 |
| Stage 3 (Active Prober) | 7.0 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.anthropic.com/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://www.anthropic.com/api/country` |
| 200 | `probe` | `https://cdn.sanity.io/` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (7993 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `499` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `19` files (in chunks as `wc_*.js`)
- Provenance/raw graph: `62` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 403 | `https://a-api.anthropic.com/` |
| 403 | `https://investor.anthropic.com/%5C` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.1 | chunks=37 rsc=0 |
| `stage1_cdp` | 0 | 11.7 | scripts=40 xhr_json=2 |
| `stage1_subdomains` | 124 | 22.7 | 139 found -> 62 live |
| `stage1_katana` | 124 | 90.1 | urls=499 chunks=256 |
| `stage2_ast` | 0 | 0.4 | parsed=60 routes=3 sdks=0 maps=0 |
| `stage2_webcrack` | 0 | 9.0 | outputs=19 |
| `stage2_ast` | 0 | 0.8 | parsed=76 routes=3 sdks=0 maps=0 |
| `stage2_trufflehog` | 0 | 1.6 | findings=0 |
| `stage2_chunks` | 0 | 60.7 | downloaded=78 public_maps=0 |
| `stage3_httpx` | 2 | 0.4 | candidates=701 live200=0 |
