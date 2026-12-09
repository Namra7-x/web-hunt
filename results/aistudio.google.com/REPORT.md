# AI Leak Hunt Report: `aistudio.google.com`

- **Target:** https://aistudio.google.com/
- **Duration:** `0:27` (27.0s)
- **Chunks Analyzed:** 15 (`files_parsed=13`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 24.6 |
| Stage 2 (Chunks + AST) | 0.5 |
| Stage 3 (Active Prober) | 1.8 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `probe` | `https://aistudio.google.com/sitemap/index.xml` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (1321 bytes) + `top_chunks/` (1 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://aistudio.google.com/ambientdata` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.0 | chunks=1 rsc=0 |
| `stage1_subdomains` | 0 | 7.6 | 1 found -> 1 live |
| `stage1_cdp` | 0 | 14.5 | scripts=1 xhr_json=1 |
| `stage1_camoufox` | 0 | 10.1 | mode=camoufox scripts=1 xhr_json=2 |
| `stage2_ast` | 0 | 0.4 | parsed=13 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 0.5 | downloaded=15 public_maps=0 |
