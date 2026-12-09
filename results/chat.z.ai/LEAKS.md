# AI Leak Hunt Report: `chat.z.ai`

- **Target:** https://chat.z.ai/
- **Duration:** `0:43` (42.9s)
- **Chunks Analyzed:** 9 (`files_parsed=9`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 40.3 |
| Stage 2 (Chunks + AST) | 0.4 |
| Stage 3 (Active Prober) | 2.1 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://chat.z.ai/api/config` |
| 200 | `cdp_xhr` | `https://chat.z.ai/api/v1/auths/` |
| 200 | `cdp_xhr` | `https://chat.z.ai/api/models` |
| 200 | `cdp_xhr` | `https://chat.z.ai/api/v1/scene-cfg/?model=x-preview-l` |
| 200 | `cdp_xhr` | `https://chat.z.ai/api/v1/scene-cfg/?model=glm-5.2` |
| 200 | `cdp_xhr` | `https://pixel-config.reddit.com/pixels/a2_hm8uup7421lr/config` |
| 200 | `probe` | `https://chat.z.ai/manifest.json` |
| 200 | `probe` | `https://chat.z.ai/api/v1/users/user/settings` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://chat.z.ai/api/config` — models: `0702-RL-API`, `glm-5.3`, `glm-5.4`; config: version, completion_version, enabled, cookie_v2_issue_enabled, token_v2_issue_enabled, providers
- `https://chat.z.ai/api/v1/auths/` — config: profile_image_url
- `https://chat.z.ai/api/models` — models: `glm-5.2`, `glm-5.3`, `x-preview-l`, `glm-5.4`; config: urlIdx, profile_image_url, icon_url
- `https://chat.z.ai/api/v1/scene-cfg/?model=x-preview-l` — models: `x-preview-l`, `item-xPhPHk`, `item-vXAqTK`, `item-6DFfB4`, `item-YrQYLB`, `item-fe4Won`, `item-DMeUqG`, `item-XYkuJs`, `item-MN3INy`, `item-8GikGu`, `item-TSWkl4`, `item-4YwHmg`, `item-xeETvR`, `item-SsV0s2`, `item-P3M91c`; config: share_urls
- `https://chat.z.ai/api/v1/scene-cfg/?model=glm-5.2` — models: `default`, `item-xPhPHk`, `item-vXAqTK`, `item-6DFfB4`, `item-YrQYLB`, `item-fe4Won`, `item-DMeUqG`, `item-XYkuJs`, `item-MN3INy`, `item-8GikGu`, `item-TSWkl4`, `item-4YwHmg`, `item-xeETvR`, `item-SsV0s2`, `item-P3M91c`; config: share_urls
- `https://chat.z.ai/manifest.json` — config: start_url

- **Agent handoff:** `agent_context.json` (483961 bytes) + `top_chunks/` (1 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://chat.z.ai/api/v1/auths/refresh` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 2.2 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 14.1 | scripts=0 xhr_json=6 |
| `stage1_subdomains` | 124 | 27.5 | 0 found -> 0 live |
| `stage1_camoufox` | 0 | 12.9 | mode=camoufox scripts=0 xhr_json=11 |
| `stage2_ast` | 0 | 0.4 | parsed=9 routes=6 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 0.4 | downloaded=9 public_maps=0 |
