# AI Leak Hunt Report: `notebook.google.com`

- **Target:** https://notebook.google.com/
- **Duration:** `0:31` (31.3s)
- **Chunks Analyzed:** 13 (`files_parsed=11`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 29.2 |
| Stage 2 (Chunks + AST) | 0.5 |
| Stage 3 (Active Prober) | 1.4 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (1040 bytes) + `top_chunks/` (5 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.4 | chunks=1 rsc=0 |
| `stage1_cdp` | 0 | 12.1 | scripts=1 xhr_json=1 |
| `stage1_subdomains` | 124 | 15.5 | 0 found -> 0 live |
| `stage1_camoufox` | 0 | 13.7 | mode=camoufox scripts=1 xhr_json=2 |
| `stage2_ast` | 0 | 0.4 | parsed=11 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 0.5 | downloaded=13 public_maps=0 |
