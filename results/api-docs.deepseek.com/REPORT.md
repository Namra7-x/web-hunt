# AI Leak Hunt Report: `api-docs.deepseek.com`

- **Target:** https://api-docs.deepseek.com/
- **Duration:** `1:44` (103.7s)
- **Chunks Analyzed:** 54 (`files_parsed=47`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 27.1 |
| Stage 2 (Chunks + AST) | 68.0 |
| Stage 3 (Active Prober) | 8.4 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `probe` | `https://api-docs.deepseek.com/search-index.json?_=8979f1a1` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://api-docs.deepseek.com/search-index.json?_=8979f1a1` — config: version

- **Agent handoff:** `agent_context.json` (15644 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 3.9 | chunks=2 rsc=0 |
| `stage1_cdp` | 0 | 15.8 | scripts=52 xhr_json=0 |
| `stage1_subdomains` | 0 | 27.1 | 171 found -> 50 live |
| `stage2_ast` | 0 | 0.8 | parsed=47 routes=23 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 68.0 | downloaded=54 public_maps=0 |
