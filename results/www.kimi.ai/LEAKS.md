# AI Leak Hunt Report: `www.kimi.ai`

- **Target:** https://www.kimi.ai/
- **Duration:** `4:34` (273.6s)
- **Chunks Analyzed:** 230 (`files_parsed=188`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 22.3 |
| Stage 2 (Chunks + AST) | 243.0 |
| Stage 3 (Active Prober) | 8.0 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://apmplus.ap-southeast-1.volces.com/settings/get/webpro?aid=1000056` |
| 200 | `cdp_xhr` | `https://www.kimi.ai/updatez?v=2026-12-09%2018%3A15%3A24` |
| 200 | `cdp_xhr` | `https://google.com/.well-known/web-identity` |
| 200 | `cdp_xhr` | `https://gator.volces.com/webid` |
| 200 | `cdp_xhr` | `https://gator.volces.com/list` |
| 200 | `cdp_xhr` | `https://gator.volces.com/tobid` |
| 200 | `cdp_xhr` | `https://tab.volces.com/service/2/abtest_config/` |
| 200 | `cdp_xhr` | `https://www.kimi.ai/apiv2/kimi.gateway.chat.v1.KimiPlusService/ListKimiPlus` |
| 200 | `cdp_xhr` | `https://www.kimi.ai/apiv2/kimi.gateway.config.v1.ConfigService/GetAvailableModels` |
| 200 | `cdp_xhr` | `https://www.kimi.ai/apiv2/kimi.gateway.order.v1.GoodsService/ListGoods` |
| 200 | `cdp_xhr` | `https://www.kimi.ai/apiv2/kimi.gateway.config.v1.ConfigService/GetConfig` |
| 200 | `cdp_xhr` | `https://www.kimi.ai/apiv2/kimi.gateway.promotionalasset.v1.PromotionalAssetService/ListPromotionalAssets` |
| 200 | `cdp_xhr` | `https://www.kimi.ai/apiv2/kimi.gateway.config.v1.ConfigService/GetSidebarConfig` |
| 200 | `cdp_xhr` | `https://www.kimi.ai/apiv2/kimi.gateway.inspiration.v1.InspirationService/ListItems` |
| 200 | `probe` | `https://www.kimi.ai/updatez?v=2026-12-09+18%3A15%3A24` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://apmplus.ap-southeast-1.volces.com/settings/get/webpro?aid=1000056` — pricing/tier: `sample_rate=1`, `sample_rate=0.0001`, `sample_rate=0.02`
- `https://google.com/.well-known/web-identity` — config: provider_urls, accounts_endpoint, login_url
- `https://www.kimi.ai/apiv2/kimi.gateway.chat.v1.KimiPlusService/ListKimiPlus` — config: sceneIconUrl, avatarUrl
- `https://www.kimi.ai/apiv2/kimi.gateway.config.v1.ConfigService/GetAvailableModels` — models: `k3-agent`, `k28-instant`; config: enabled
- `https://www.kimi.ai/apiv2/kimi.gateway.order.v1.GoodsService/ListGoods` — pricing/tier: `priceInCents=19900`, `priceInCents=190800`, `priceInCents=94800`, `priceInCents=9900`, `priceInCents=37200`, `priceInCents=3900`, `priceInCents=18000`, `priceInCents=1900`, `priceInCents=0`; config: useRegion, version
- `https://www.kimi.ai/apiv2/kimi.gateway.config.v1.ConfigService/GetConfig` — config: blackFridayUrl, blackFridayIconEnabled, blackFridayWebCharmUrl, iconUrls, enabled, iconUrl, avatarUrl, thumbnailUrl
- `https://www.kimi.ai/apiv2/kimi.gateway.inspiration.v1.InspirationService/ListItems` — models: `make3d-house-fire-sim`, `make3d-dance-novel-street`, `make3d-creek-stone-beach`, `make3d-sound-made-visible`, `make3d-the-ten-routes`, `make3d-fish-and-me`, `tails`, `athena-owl`, `make3d-webgpu-open-sea`, `gummy-bear`, `dogtoy-brand-site`, `completo`, `still-portfolio`, `screen-room`, `monopoly-collectible-set`; config: coverUrl, heroVideoUrl, previewUrl, glbPreviewUrl

- **Agent handoff:** `agent_context.json` (350532 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 403 | `https://cdn.kimi.ai/` |
| 403 | `https://statics.kimi.ai/` |
| 403 | `https://kimi-img.kimi.ai/` |
| 405 | `https://www.kimi.ai/apiv2/kimi.gateway.chat.v1.KimiPlusService/ListKimiPlus` |
| 405 | `https://www.kimi.ai/apiv2/kimi.gateway.config.v1.ConfigService/GetAvailableModels` |
| 405 | `https://www.kimi.ai/apiv2/kimi.gateway.config.v1.ConfigService/GetSidebarConfig` |
| 405 | `https://www.kimi.ai/apiv2/kimi.gateway.config.v1.ConfigService/GetConfig` |
| 405 | `https://www.kimi.ai/apiv2/kimi.gateway.membership.v2.MembershipService/GetSubscriptionStats` |
| 405 | `https://www.kimi.ai/apiv2/kimi.gateway.inspiration.v1.InspirationService/ListItems` |
| 405 | `https://www.kimi.ai/apiv2/kimi.gateway.order.v1.GoodsService/ListGoods` |
| 405 | `https://www.kimi.ai/apiv2/kimi.gateway.slides.v1.SlidesService/ListStyles` |
| 405 | `https://www.kimi.ai/apiv2/kimi.gateway.promotionalasset.v1.PromotionalAssetService/ListPromotionalAssets` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 2.0 | chunks=139 rsc=0 |
| `stage1_cdp` | 0 | 11.7 | scripts=206 xhr_json=16 |
| `stage1_subdomains` | 124 | 22.3 | 12 found -> 9 live |
| `stage2_ast` | 0 | 1.2 | parsed=188 routes=2 sdks=0 maps=0 |
| `stage2_ast` | 0 | 1.2 | parsed=188 routes=2 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 243.0 | downloaded=230 public_maps=0 |
