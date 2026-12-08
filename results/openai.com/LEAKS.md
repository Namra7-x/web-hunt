# AI Leak Hunt Report: `openai.com`

- **Target:** https://openai.com/
- **Duration:** `0:55` (55.3s)
- **Chunks Analyzed:** 0 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 39.1 |
| Stage 2 (Chunks + AST) | 0.4 |
| Stage 3 (Active Prober) | 15.8 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.openai.com/api/v2/components.json` |
| 200 | `probe` | `https://openai.com/sitemap.xml` |

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 403 | `https://openai.com/` |
| 403 | `https://openai.com/microsoft-for-startups/` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.5 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 11.4 | scripts=0 xhr_json=1 |
| `stage1_subdomains` | 0 | 39.1 | 1000 found -> 370 live |
| `stage2_ast` | 0 | 0.4 | parsed=0 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 0.4 | downloaded=0 public_maps=0 |
