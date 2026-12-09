# AI Leak Hunt Report: `deepmind.google`

- **Target:** https://deepmind.google/
- **Duration:** `0:32` (31.8s)
- **Chunks Analyzed:** 10 (`files_parsed=4`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 25.8 |
| Stage 2 (Chunks + AST) | 1.3 |
| Stage 3 (Active Prober) | 4.7 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `cdp_xhr` | `https://jnn-pa.googleapis.com/$rpc/google.internal.waa.v1.Waa/GenerateIT` |
| 200 | `cdp_xhr` | `https://www.youtube.com/youtubei/v1/log_event?alt=json` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (1373 bytes) + `top_chunks/` (0 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.2 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 13.3 | scripts=1 xhr_json=3 |
| `stage1_subdomains` | 0 | 15.4 | 11 found -> 2 live |
| `stage1_camoufox` | 0 | 10.5 | mode=camoufox scripts=1 xhr_json=4 |
| `stage2_ast` | 0 | 0.4 | parsed=4 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 1.3 | downloaded=10 public_maps=0 |
