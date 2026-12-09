# AI Leak Hunt Report: `arena.ai`

- **Target:** https://arena.ai/
- **Duration:** `0:31` (30.8s)
- **Chunks Analyzed:** 104 (`files_parsed=41`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 20.9 |
| Stage 2 (Chunks + AST) | 6.2 |
| Stage 3 (Active Prober) | 3.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.arena.ai/api/v2/components.json` |
| 200 | `camoufox_xhr` | `https://arena.ai/nextjs-api/model-catalog` |
| 200 | `camoufox_xhr` | `https://arena.ai/rpc/api/surveys/?token=phc_LG7IJbVJqBsk584rbcKca0D5lV2vHguiijDrVji7yDM&ip=0&_=1796827807526&ver=1.360.0` |
| 200 | `camoufox_xhr` | `https://arena.ai/nextjs-api/autoeval/release-banner` |
| 200 | `probe` | `https://platform.arena.ai/api/models` |
| 200 | `probe` | `https://portal.api.preview.arena.ai/api/models` |
| 200 | `probe` | `https://arena.ai/rpc/api/surveys/?_=1796827807526&ip=0&token=phc_LG7IJbVJqBsk584rbcKca0D5lV2vHguiijDrVji7yDM&ver=1.360.0` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://arena.ai/nextjs-api/model-catalog` — models: `01a0ca93-91d0-7bb4-843e-02dc64ca64f6`, `gpt-6-luna-max`, `01a117ba-842b-76c6-bffb-9ca7bc4a6e45`, `claude-haiku-5.5-high`, `01a14c4a-9269-761f-843d-f047a26d1d6c`, `deepseek-v4.1-flash-high`, `deepseekVisionToolCalling`, `deepseek`, `01a1eac0-c0e0-7aec-b4bb-f6829e2c28a8`, `gpt-6.2-sol-max`, `01a0c469-f59d-7f2d-93eb-606f7b9bdbe5`, `019ff69d-0234-7d00-a218-8fefcc9b7a9d`, `01a0c5d1-9000-71c6-9c2c-b1b958c71006`, `019f7cb6-9dc5-70ef-aadb-e1287c3384e3`, `01a233a8-c768-7bc4-ad04-eb4f075732c7`; config: provider
- `https://arena.ai/rpc/api/surveys/?token=phc_LG7IJbVJqBsk584rbcKca0D5lV2vHguiijDrVji7yDM&ip=0&_=1796827807526&ver=1.360.0` — flags: `internal_targeting_flag_key=survey-targeting-040f870c64-custom`; config: urlMatchType
- `https://platform.arena.ai/api/models` — models: `beam-1.0-501b-a23b`, `step-5-preview`, `solar-pro4`, `mimo-v2.5-pro`, `mimo-v2.6-flash`, `mimo-v2.6-pro`, `hy4-preview`, `hy3`, `mistral-medium-3.5`, `mistral`, `Mistral Medium 3.5`, `mistral-large-4`, `Mistral Large 4`, `inkling`, `inkling-small`; config: provider, endpoint
- `https://portal.api.preview.arena.ai/api/models` — models: `beam-1.0-501b-a23b`, `step-5-preview`, `solar-pro4`, `mimo-v2.5-pro`, `mimo-v2.6-flash`, `mimo-v2.6-pro`, `hy4-preview`, `hy3`, `mistral-medium-3.5`, `mistral`, `Mistral Medium 3.5`, `mistral-large-4`, `Mistral Large 4`, `inkling`, `inkling-small`; config: provider, endpoint
- `https://arena.ai/rpc/api/surveys/?_=1796827807526&ip=0&token=phc_LG7IJbVJqBsk584rbcKca0D5lV2vHguiijDrVji7yDM&ver=1.360.0` — flags: `internal_targeting_flag_key=survey-targeting-040f870c64-custom`; config: urlMatchType

- **Agent handoff:** `agent_context.json` (172411 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Structural AST Model/Codename Maps

- `model_or_tier_object` in `f137e279f790c114_0phkuvib_t5wm.js` (``)
- `model_or_tier_object` in `f137e279f790c114_0phkuvib_t5wm.js` (`displayName, provider, capabilities`)

_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.7 | chunks=74 rsc=0 |
| `stage1_subdomains` | 0 | 8.1 | 104 found -> 27 live |
| `stage1_cdp` | 0 | 10.9 | scripts=74 xhr_json=1 |
| `stage1_camoufox` | 0 | 10.1 | mode=camoufox scripts=89 xhr_json=4 |
| `stage2_ast` | 0 | 0.8 | parsed=41 routes=0 sdks=0 maps=2 |
| `stage2_chunks` | 0 | 6.2 | downloaded=104 public_maps=0 |
