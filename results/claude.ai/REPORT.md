# AI Leak Hunt Report: `claude.ai`

- **Target:** https://claude.ai/
- **Duration:** `0:37` (36.6s)
- **Chunks Analyzed:** 0 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 35.5 |
| Stage 2 (Chunks + AST) | 0.4 |
| Stage 3 (Active Prober) | 0.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.claude.ai/api/v2/components.json` |

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 403 | `https://claude.ai/api/desktop/` |
| 403 | `https://claude.ai/login` |
| 403 | `https://claude.ai/` |
| 403 | `https://claude.ai/artifacts/` |
| 403 | `https://claude.ai/artifact/` |
| 403 | `https://claude.ai/code/frame/` |
| 403 | `https://claude.ai/manifest.json` |
| 403 | `https://claude.ai/sitemap.xml` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.6 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 11.4 | scripts=0 xhr_json=1 |
| `stage1_subdomains` | 0 | 35.5 | 78 found -> 15 live |
| `stage2_ast` | 0 | 0.4 | parsed=0 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 0.4 | downloaded=0 public_maps=0 |
