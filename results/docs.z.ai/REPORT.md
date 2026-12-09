# AI Leak Hunt Report: `docs.z.ai`

- **Target:** https://docs.z.ai/
- **Duration:** `0:25` (25.0s)
- **Chunks Analyzed:** 37 (`files_parsed=33`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 19.3 |
| Stage 2 (Chunks + AST) | 2.4 |
| Stage 3 (Active Prober) | 3.3 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://cdn.weglot.com/projects-settings/7ae89484afbb0792d1213251a274a3c80.json` |
| 200 | `cdp_xhr` | `https://pixel-config.reddit.com/pixels/a2_hm8uup7421lr/config` |
| 200 | `cdp_xhr` | `https://api.z.ai/api/biz/userBehaviorTracking` |
| 200 | `cdp_xhr` | `https://api.z.ai/api/biz/operation/query?ids=1167` |
| 200 | `probe` | `https://api.z.ai/api/models` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://cdn.weglot.com/projects-settings/7ae89484afbb0792d1213251a274a3c80.json` — models: `z-ai`, `w-47d27eb402`; flags: `with_flags`, `flag_type=rectangle_mat`; config: media_enabled, external_enabled, page_views_enabled, versions, pending_translation_enabled, curl_ssl_check_enabled, api_base_url, provider, enabled, automatic_translation_enabled

- **Agent handoff:** `agent_context.json` (7799 bytes) + `top_chunks/` (3 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.8 | chunks=0 rsc=0 |
| `stage1_subdomains` | 0 | 17.1 | 109 found -> 20 live |
| `stage1_cdp` | 0 | 19.3 | scripts=12 xhr_json=4 |
| `stage2_ast` | 0 | 0.4 | parsed=33 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 2.4 | downloaded=37 public_maps=0 |
