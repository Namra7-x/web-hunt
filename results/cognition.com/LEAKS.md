# AI Leak Hunt Report: `cognition.com`

- **Target:** https://cognition.com/frontiercode
- **Duration:** `0:21` (20.9s)
- **Chunks Analyzed:** 44 (`files_parsed=24`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 12.1 |
| Stage 2 (Chunks + AST) | 7.5 |
| Stage 3 (Active Prober) | 1.1 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://cognition.com/lottie/build_2.json` |
| 200 | `cdp_xhr` | `https://cognition.com/api/geo` |
| 200 | `cdp_xhr` | `https://2mc9cv2v.api.sanity.io/v2025-09-25/check/cors` |
| 200 | `cdp_xhr` | `https://pixel-config.reddit.com/pixels/a2_h9wbdhog7cy2/config` |
| 200 | `probe` | `https://api.sanity.io/` |
| 200 | `probe` | `https://cdn.sanity.io/` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (25523 bytes) + `top_chunks/` (11 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.7 | chunks=20 rsc=0 |
| `stage1_subdomains` | 0 | 10.9 | 8 found -> 1 live |
| `stage1_cdp` | 0 | 12.1 | scripts=30 xhr_json=4 |
| `stage2_ast` | 0 | 0.8 | parsed=24 routes=1 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 7.5 | downloaded=44 public_maps=0 |
