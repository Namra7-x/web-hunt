# AI Leak Hunt Report: `antigravity.google`

- **Target:** https://antigravity.google/
- **Duration:** `0:40` (39.8s)
- **Chunks Analyzed:** 84 (`files_parsed=69`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 27.5 |
| Stage 2 (Chunks + AST) | 10.8 |
| Stage 3 (Active Prober) | 1.4 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `probe` | `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/releases` |
| 200 | `probe` | `https://antigravity-ide-auto-updater-974169037036.us-central1.run.app/releases` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/releases` — config: version
- `https://antigravity-ide-auto-updater-974169037036.us-central1.run.app/releases` — config: version

- **Agent handoff:** `agent_context.json` (7045 bytes) + `top_chunks/` (14 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://antigravity.google/api/newsletter/subscribe` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.6 | chunks=25 rsc=0 |
| `stage1_cdp` | 0 | 17.3 | scripts=65 xhr_json=1 |
| `stage1_subdomains` | 124 | 27.5 | 0 found -> 0 live |
| `stage2_ast` | 0 | 0.4 | parsed=69 routes=5 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 10.8 | downloaded=84 public_maps=0 |
