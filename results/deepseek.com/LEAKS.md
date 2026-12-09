# AI Leak Hunt Report: `deepseek.com`

- **Target:** https://deepseek.com/
- **Duration:** `0:31` (30.9s)
- **Chunks Analyzed:** 35 (`files_parsed=35`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 24.9 |
| Stage 2 (Chunks + AST) | 2.0 |
| Stage 3 (Active Prober) | 4.0 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://chat.deepseek.com/api/v0/ip_to_country_code` |
| 200 | `cdp_xhr` | `https://gator.volces.com/webid` |
| 200 | `cdp_xhr` | `https://gator.volces.com/list` |
| 200 | `cdp_xhr` | `https://apmplus.volces.com/settings/get/webpro?aid=1001531` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://apmplus.volces.com/settings/get/webpro?aid=1001531` — pricing/tier: `sample_rate=1`, `sample_rate=0.01`, `sample_rate=0.1`

- **Agent handoff:** `agent_context.json` (4266 bytes) + `top_chunks/` (2 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.7 | chunks=18 rsc=0 |
| `stage1_cdp` | 0 | 14.2 | scripts=23 xhr_json=4 |
| `stage1_subdomains` | 0 | 24.9 | 171 found -> 50 live |
| `stage2_ast` | 0 | 0.4 | parsed=35 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 2.0 | downloaded=35 public_maps=0 |
