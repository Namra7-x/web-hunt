# AI Leak Hunt Report: `artificialanalysis.ai`

- **Target:** https://artificialanalysis.ai/
- **Duration:** `0:55` (55.1s)
- **Chunks Analyzed:** 96 (`files_parsed=57`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 27.6 |
| Stage 2 (Chunks + AST) | 21.4 |
| Stage 3 (Active Prober) | 5.9 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://artificialanalysis.ai/api/geo` |
| 200 | `cdp_xhr` | `https://artificialanalysis.ai/togshop/flags/?v=2` |
| 200 | `cdp_xhr` | `https://analytics.ahrefs.com/api/event` |
| 200 | `probe` | `https://artificialanalysis.ai/data/889f3e00d74fd926.txt` |
| 200 | `probe` | `https://artificialanalysis.ai/data/8bcfe416eb9bf19e.txt` |
| 200 | `probe` | `https://artificialanalysis.ai/api/auth/get-session` |
| 200 | `probe` | `https://artificialanalysis.ai/data/28b3772a495c094f.txt` |
| 200 | `probe` | `https://artificialanalysis.ai/api/me/plan` |
| 200 | `probe` | `https://artificialanalysis.ai/data/dea506e970de3f87.txt` |
| 200 | `probe` | `https://artificialanalysis.ai/data/b2ca3023f67eb50f.txt` |

### Feature Flag SDK Replays

- `posthog` (`https://us.i.posthog.com/decide?v=3`)

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://artificialanalysis.ai/togshop/flags/?v=2` — flags: `errorsWhileComputingFlags`
- `https://artificialanalysis.ai/api/me/plan` — pricing/tier: `plan=free`
- `posthog` via `https://us.i.posthog.com/decide?v=3` — flags: `errorsWhileComputingFlags`

- **Agent handoff:** `agent_context.json` (27320 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 401 | `https://artificialanalysis.ai/api/auth/organization/get-full-organization` |
| 401 | `https://artificialanalysis.ai/api/saved-model-sets` |
| 405 | `https://artificialanalysis.ai/api/models/output-speed-over-time` |
| 405 | `https://artificialanalysis.ai/api/article-alerts/subscribe` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.8 | chunks=53 rsc=0 |
| `stage1_cdp` | 0 | 13.3 | scripts=66 xhr_json=3 |
| `stage1_subdomains` | 124 | 27.6 | 0 found -> 0 live |
| `stage2_ast` | 0 | 0.8 | parsed=57 routes=10 sdks=1 maps=0 |
| `stage2_chunks` | 0 | 21.4 | downloaded=96 public_maps=0 |
