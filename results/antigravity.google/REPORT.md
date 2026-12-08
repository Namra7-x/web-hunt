# AI Leak Hunt Report: `antigravity.google`

- **Target:** https://antigravity.google/
- **Duration:** `0:46` (46.0s)
- **Chunks Analyzed:** 64 (`files_parsed=54`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 34.2 |
| Stage 2 (Chunks + AST) | 10.6 |
| Stage 3 (Active Prober) | 1.3 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `probe` | `https://antigravity.google/sitemap.xml` |

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://antigravity.google/api/newsletter/subscribe` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.7 | chunks=25 rsc=0 |
| `stage1_cdp` | 0 | 16.1 | scripts=64 xhr_json=1 |
| `stage1_subdomains` | 0 | 34.2 | 7 found -> 1 live |
| `stage2_ast` | 0 | 0.4 | parsed=54 routes=6 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 10.6 | downloaded=64 public_maps=0 |
