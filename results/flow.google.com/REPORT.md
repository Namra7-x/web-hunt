# AI Leak Hunt Report: `flow.google.com`

- **Target:** https://flow.google.com/
- **Duration:** `0:30` (30.4s)
- **Chunks Analyzed:** 15 (`files_parsed=13`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 29.4 |
| Stage 2 (Chunks + AST) | 0.6 |
| Stage 3 (Active Prober) | 0.4 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `cdp_xhr` | `https://ogads-pa.clients6.google.com/$rpc/google.internal.onegoogle.asyncdata.v1.AsyncDataService/GetAsyncData` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (1307 bytes) + `top_chunks/` (4 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.5 | chunks=1 rsc=0 |
| `stage1_subdomains` | 124 | 15.4 | 0 found -> 0 live |
| `stage1_cdp` | 0 | 18.9 | scripts=1 xhr_json=2 |
| `stage1_camoufox` | 0 | 10.4 | mode=camoufox scripts=1 xhr_json=4 |
| `stage2_ast` | 0 | 0.4 | parsed=13 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 0.6 | downloaded=15 public_maps=0 |
