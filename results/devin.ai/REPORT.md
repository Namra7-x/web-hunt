# AI Leak Hunt Report: `devin.ai`

- **Target:** https://devin.ai/
- **Duration:** `0:31` (31.3s)
- **Chunks Analyzed:** 83 (`files_parsed=59`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 13.7 |
| Stage 2 (Chunks + AST) | 8.3 |
| Stage 3 (Active Prober) | 8.7 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.devin.ai/api/v2/components.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (10667 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.3 | chunks=13 rsc=0 |
| `stage1_subdomains` | 0 | 9.9 | 88 found -> 26 live |
| `stage1_cdp` | 0 | 13.7 | scripts=57 xhr_json=1 |
| `stage2_ast` | 0 | 0.8 | parsed=58 routes=5 sdks=0 maps=0 |
| `stage2_ast` | 0 | 0.8 | parsed=59 routes=5 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 8.3 | downloaded=83 public_maps=0 |
