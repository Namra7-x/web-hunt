# AI Leak Hunt Report: `www.perplexity.ai`

- **Target:** https://www.perplexity.ai/
- **Duration:** `0:38` (38.2s)
- **Chunks Analyzed:** 2 (`files_parsed=2`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 37.1 |
| Stage 2 (Chunks + AST) | 0.4 |
| Stage 3 (Active Prober) | 0.7 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `probe` | `https://www.perplexity.ai/manifest.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://www.perplexity.ai/manifest.json` — config: start_url

- **Agent handoff:** `agent_context.json` (960 bytes) + `top_chunks/` (0 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 2.0 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 13.7 | scripts=0 xhr_json=0 |
| `stage1_subdomains` | 124 | 27.5 | 0 found -> 0 live |
| `stage1_camoufox` | 0 | 9.6 | mode=camoufox scripts=0 xhr_json=0 |
| `stage2_ast` | 0 | 0.4 | parsed=2 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 0.4 | downloaded=2 public_maps=0 |
