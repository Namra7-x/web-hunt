# AI Leak Hunt Report: `www.anthropic.com`

- **Target:** https://www.anthropic.com/
- **Duration:** `0:39` (39.3s)
- **Chunks Analyzed:** 79 (`files_parsed=67`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 14.3 |
| Stage 2 (Chunks + AST) | 18.0 |
| Stage 3 (Active Prober) | 6.8 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.anthropic.com/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://www.anthropic.com/api/country` |
| 200 | `probe` | `https://cdn.sanity.io/` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (8728 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.8 | chunks=37 rsc=0 |
| `stage1_cdp` | 0 | 13.7 | scripts=40 xhr_json=2 |
| `stage1_subdomains` | 0 | 14.3 | 369 found -> 95 live |
| `stage2_ast` | 0 | 1.2 | parsed=67 routes=1 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 18.0 | downloaded=79 public_maps=0 |
