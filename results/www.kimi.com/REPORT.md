# AI Leak Hunt Report: `www.kimi.com`

- **Target:** https://www.kimi.com/en/docs
- **Duration:** `0:42` (41.7s)
- **Chunks Analyzed:** 4 (`files_parsed=4`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 34.3 |
| Stage 2 (Chunks + AST) | 0.4 |
| Stage 3 (Active Prober) | 6.9 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://apmplus.volces.com/settings/get/webpro?aid=566559` |
| 200 | `cdp_xhr` | `https://gator.volces.com/webid` |
| 200 | `cdp_xhr` | `https://www.kimi.com/updatez?v=2026-12-09%2018%3A15%3A24` |
| 200 | `cdp_xhr` | `https://www.kimi.com/apiv2/kimi.gateway.config.v1.ConfigService/GetAvailableModels` |
| 200 | `cdp_xhr` | `https://www.kimi.com/apiv2/kimi.gateway.config.v1.ConfigService/GetConfig` |
| 200 | `cdp_xhr` | `https://gator.volces.com/tobid` |
| 200 | `cdp_xhr` | `https://www.kimi.com/apiv2/kimi.gateway.chat.v1.KimiPlusService/ListKimiPlus` |
| 200 | `cdp_xhr` | `https://www.kimi.com/apiv2/kimi.gateway.suggest.v1.ShowcaseService/ListDefaultShowcases` |
| 200 | `cdp_xhr` | `https://gator.volces.com/list` |
| 200 | `cdp_xhr` | `https://www.kimi.com/apiv2/kimi.gateway.promotionalasset.v1.PromotionalAssetService/ListPromotionalAssets` |
| 200 | `cdp_xhr` | `https://tab.volces.com/service/2/abtest_config/` |
| 200 | `cdp_xhr` | `https://www.kimi.com/apiv2/kimi.gateway.inspiration.v1.InspirationService/ListItems` |
| 200 | `cdp_xhr` | `https://www.kimi.com/apiv2/kimi.gateway.config.v1.ConfigService/GetSidebarConfig` |
| 200 | `cdp_xhr` | `https://www.kimi.com/apiv2/kimi.gateway.order.v1.GoodsService/ListGoods` |
| 200 | `probe` | `https://www.kimi.com/updatez?v=2026-12-09+18%3A15%3A24` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://apmplus.volces.com/settings/get/webpro?aid=566559` — pricing/tier: `sample_rate=1`, `sample_rate=0.0001`, `sample_rate=0`, `sample_rate=0.01`
- `https://www.kimi.com/apiv2/kimi.gateway.config.v1.ConfigService/GetAvailableModels` — models: `k3-agent`, `k28-instant`; config: enabled
- `https://www.kimi.com/apiv2/kimi.gateway.config.v1.ConfigService/GetConfig` — config: blackFridayUrl, blackFridayIconEnabled, blackFridayWebCharmUrl, iconUrls, enabled, iconUrl, avatarUrl, thumbnailUrl
- `https://www.kimi.com/apiv2/kimi.gateway.chat.v1.KimiPlusService/ListKimiPlus` — config: sceneIconUrl, avatarUrl
- `https://www.kimi.com/apiv2/kimi.gateway.suggest.v1.ShowcaseService/ListDefaultShowcases` — config: iconUrl, iconUrlDark, iconUrlMobile, url, thumbnailUrl, avatarUrl
- `https://www.kimi.com/apiv2/kimi.gateway.inspiration.v1.InspirationService/ListItems` — models: `make3d-house-fire-sim`, `make3d-dance-novel-street`, `make3d-creek-stone-beach`, `make3d-sound-made-visible`, `make3d-the-ten-routes`, `make3d-fish-and-me`, `tails`, `athena-owl`, `make3d-webgpu-open-sea`, `gummy-bear`, `dogtoy-brand-site`, `completo`, `still-portfolio`, `screen-room`, `monopoly-collectible-set`; config: coverUrl, heroVideoUrl, previewUrl, glbPreviewUrl
- `https://www.kimi.com/apiv2/kimi.gateway.order.v1.GoodsService/ListGoods` — pricing/tier: `priceInCents=19900`, `priceInCents=190800`, `priceInCents=94800`, `priceInCents=9900`, `priceInCents=37200`, `priceInCents=3900`, `priceInCents=18000`, `priceInCents=1900`, `priceInCents=0`; config: useRegion, version

- **Agent handoff:** `agent_context.json` (358744 bytes) + `top_chunks/` (0 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://www.kimi.com/apiv2/kimi.gateway.membership.v2.MembershipService/GetSubscriptionStats` |
| 405 | `https://www.kimi.com/apiv2/kimi.gateway.inspiration.v1.InspirationService/ListItems` |
| 403 | `https://statics.moonshot.cn/` |
| 405 | `https://www.kimi.com/apiv2/kimi.gateway.chat.v1.KimiPlusService/ListKimiPlus` |
| 405 | `https://www.kimi.com/apiv2/kimi.gateway.config.v1.ConfigService/GetConfig` |
| 405 | `https://www.kimi.com/apiv2/kimi.gateway.config.v1.ConfigService/GetSidebarConfig` |
| 405 | `https://www.kimi.com/apiv2/kimi.gateway.config.v1.ConfigService/GetAvailableModels` |
| 405 | `https://www.kimi.com/apiv2/kimi.gateway.suggest.v1.ShowcaseService/ListDefaultShowcases` |
| 405 | `https://www.kimi.com/apiv2/kimi.gateway.promotionalasset.v1.PromotionalAssetService/ListPromotionalAssets` |
| 405 | `https://www.kimi.com/apiv2/kimi.gateway.order.v1.GoodsService/ListGoods` |
| 405 | `https://www.kimi.com/apiv2/kimi.gateway.slides.v1.SlidesService/ListStyles` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 3.6 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 12.6 | scripts=0 xhr_json=14 |
| `stage1_subdomains` | 0 | 19.8 | 42 found -> 19 live |
| `stage1_camoufox` | 0 | 14.5 | mode=camoufox scripts=0 xhr_json=27 |
| `stage2_ast` | 0 | 0.4 | parsed=4 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 0.4 | downloaded=4 public_maps=0 |
