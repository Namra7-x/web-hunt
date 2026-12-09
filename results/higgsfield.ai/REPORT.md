# AI Leak Hunt Report: `higgsfield.ai`

- **Target:** https://higgsfield.ai/
- **Duration:** `2:47` (166.8s)
- **Chunks Analyzed:** 454 (`files_parsed=298`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 27.5 |
| Stage 2 (Chunks + AST) | 47.3 |
| Stage 3 (Active Prober) | 91.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://l10n.higgsfield.ai/l10n/production/r/53a58834727b6a4b/routes/en/delta.1986b5827c.json` |
| 200 | `cdp_xhr` | `https://l10n.higgsfield.ai/l10n/production/r/53a58834727b6a4b/routes/en/root.fb47b8e0b8.json` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/api/server-time` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/_clerk/v1/client?__clerk_api_version=2026-11-18&_clerk_js_version=6.46.3` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/_clerk/v1/environment?__clerk_api_version=2026-11-18&_clerk_js_version=6.46.3` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/_serverFn/dd4d67fd78e8fe0e12287a2d4b1069885417efa403ad572bdd19c8af122c4951` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/cashback/top-up-progress` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/contest-participations/config?contest_key=talent_contest` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/business-unlim/state` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/plans?plan_set_key=ps_a3&with_localization=true` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/contests?size=50&contest_type=global` |
| 200 | `cdp_xhr` | `https://cms.higgsfield.ai/notices?lang=en` |
| 200 | `cdp_xhr` | `https://bzrcdn.openai.com/pixel-config/v1/QBSSzq92mDmD9n843Q9YpZ.json` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/datetime-settings` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/api/analytics/consent-decision` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/hackathons/runtime-contest` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/contests?contest_type=weekly&size=100` |
| 200 | `cdp_xhr` | `https://google.com/.well-known/web-identity` |
| 200 | `cdp_xhr` | `https://pricing.higgsfield.ai/v2/pricing-config?planVersion=latest&locale=en` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/plan-benefits` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/job-sets/costs` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/user/meta` |
| 200 | `probe` | `https://higgsfield.ai/api/route-preload-manifest?v=548e0f3a-u7RjknvRttswkxT8.js` |
| 200 | `probe` | `https://pricing.higgsfield.ai/v2/pricing-config?locale=en&planVersion=latest` |
| 200 | `probe` | `https://higgsfield.ai/_i18n/en.a961bd2fc5.json` |
| 200 | `probe` | `https://higgsfield.ai/_i18n/de.93922ac487.json` |
| 200 | `probe` | `https://higgsfield.ai/_i18n/es.bf19eeed73.json` |
| 200 | `probe` | `https://higgsfield.ai/_i18n/ja.0f3cff03f5.json` |
| 200 | `probe` | `https://higgsfield.ai/_i18n/zh.8dd2a38f4f.json` |
| 200 | `probe` | `https://higgsfield.ai/_i18n/ko.e11d22f8b7.json` |

### Feature Flag SDK Replays

- `posthog` (`https://us.i.posthog.com/decide?v=3`)

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://higgsfield.ai/_clerk/v1/environment?__clerk_api_version=2026-11-18&_clerk_js_version=6.46.3` — flags: `experimental_force_oauth_first`; pricing/tier: `has_paid_plans=False`, `strategy=oauth_microsoft`, `strategy=oauth_google`, `strategy=oauth_github`, `strategy=oauth_chatgpt`, `strategy=oauth_apple`, `create_organizations_limit=1`, `preferred_sign_in_strategy=otp`; config: minimum_supported_version, enabled, user_api_keys_enabled, orgs_api_keys_enabled, logo_url, captcha_enabled, legal_consent_enabled, instance_environment_type, logo_image_url, favicon_image_url
- `https://fnf-api-gw.higgsfield.ai/fnf/contest-participations/config?contest_key=talent_contest` — config: rules_version
- `https://fnf-api-gw.higgsfield.ai/fnf/business-unlim/state` — models: `Seedance 2.5`, `Seedance 2.0`, `Kling 3.0`, `Seedream 5.0 Pro`, `Nano Banana Pro`; pricing/tier: `plan_type=scale`, `plan_type=team`
- `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/plans?plan_set_key=ps_a3&with_localization=true` — pricing/tier: `plan_type=scale`, `credits=2500`, `price_id=price_1UBVbiCmk0pn4HuHtvJzXVRL`, `original_price=258000`, `original_monthly_price=21500`, `final_price=96002`, `final_monthly_price=8000`, `renew_price=96002`, `renew_monthly_price=8000`, `price_id=price_1UBVamCmk0pn4HuHbYjsS8HC`
- `https://fnf-api-gw.higgsfield.ai/fnf/contests?size=50&contest_type=global` — models: `98d90e17-8e95-4a7f-b9db-633ebb4aea44`, `make-your-action-scene`, `78c11281-082a-415e-a950-d5793d6101f6`, `higgsfield-seedance-2-contest`, `4263b5fb-fead-441d-aa37-62f8aa367aa1`, `higgsfield-global-film-festival`, `7834f30d-cfbf-4a1e-9d29-a2373b581c26`, `talent-contest`; config: logo_url, redirect_url, avatar_url, background_url
- `https://cms.higgsfield.ai/notices?lang=en` — models: `info`, `kling-v2-1-master`, `seedance_2_0_fast`, `kling-v2-1`, `warning`
- `https://bzrcdn.openai.com/pixel-config/v1/QBSSzq92mDmD9n843Q9YpZ.json` — config: automatic_advanced_matching_enabled
- `https://fnf-api-gw.higgsfield.ai/fnf/datetime-settings` — pricing/tier: `plan_type=scale`, `plan_type=team`, `plan_type=ultra`, `plan_type=secret`, `plan_type=max`, `plan_type=creator`, `plan_type=ultimate`, `plan_type=plus`, `plan_type=pro`, `credits=40`
- `https://fnf-api-gw.higgsfield.ai/fnf/hackathons/runtime-contest` — models: `runtime-contest`; config: logo_url, url, download_url, rules_version
- `https://fnf-api-gw.higgsfield.ai/fnf/contests?contest_type=weekly&size=100` — models: `f7da3c6a-4aa4-4aef-bff6-fab0e1ec3745`, `wcc-impossible-camera`, `3d9d77c7-728e-4aa1-bbe1-02a42178a0bb`, `wcc-the-place-you-know`, `9041f6e3-e900-4c65-9e18-58ff3f543e7d`, `wcc-the-whole-scene`, `64d7317b-ed8b-4a55-bec9-4f3708a12e3b`, `wcc-without-a-word`, `ffd7dd83-2978-449d-8be2-1619432165c7`, `wcc-the-escape`, `1a49ccb9-559a-4a8b-9885-bcadb50a488a`, `wcc-the-fixed-frame`, `0eafd701-97fb-48d7-979c-ded88c4836bd`, `wcc-before-they-meet`, `4a058ea1-07e9-49f3-9e34-5b493f773216`; config: logo_url, redirect_url, avatar_url
- `https://google.com/.well-known/web-identity` — config: provider_urls, accounts_endpoint, login_url
- `https://pricing.higgsfield.ai/v2/pricing-config?planVersion=latest&locale=en` — pricing/tier: `priceSuffix=pay once, non-recurring`, `fixedCreditsText=Fixed amount of 40 credits for 2 days`, `price=0`; config: versions
- `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/plan-benefits` — models: `Seedance 2.5`, `Seedance 2.0`; pricing/tier: `plan_type=enterprise`, `plan_type=scale`, `credits_per_seat=1250`, `credits_rollover=True`, `plan_type=team`, `credits_per_seat=400`, `credits_rollover=False`, `plan_type=max`, `plan_type=ultra`, `plan_type=plus`; config: schema_version
- `https://fnf-api-gw.higgsfield.ai/fnf/job-sets/costs` — models: `video_edit`, `seed_audio_1_5`, `elevenlabs`, `qwen_audio_tts`, `cozy_voice`, `vibe_voice`, `seed_speech`, `minimax`, `music_v2_5`, `music_v2`, `music_v1`, `sunburst`, `flare`, `utility_vector`, `vector`; pricing/tier: `cost_per_second=6`, `original_cost_per_second=6`, `cost_per_second=5`, `original_cost_per_second=5`, `cost_per_second=2.5`, `original_cost_per_second=2.5`, `cost_per_second=2`, `original_cost_per_second=2`, `base_credits=0`, `credits=9.0`; config: version
- `https://fnf-api-gw.higgsfield.ai/fnf/user/meta` — config: region_code
- `https://higgsfield.ai/api/route-preload-manifest?v=548e0f3a-u7RjknvRttswkxT8.js` — config: /_private/ai-host
- `https://pricing.higgsfield.ai/v2/pricing-config?locale=en&planVersion=latest` — pricing/tier: `priceSuffix=pay once, non-recurring`, `fixedCreditsText=Fixed amount of 40 credits for 2 days`, `price=0`; config: versions
- `posthog` via `https://us.i.posthog.com/decide?v=3` — flags: `errorsWhileComputingFlags`

- **Agent handoff:** `agent_context.json` (677441 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 401 | `https://fnf-api-gw.higgsfield.ai/fnf-arena` |
| 403 | `https://reward.tremendous.com/rewards/payout/` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.8 | chunks=185 rsc=0 |
| `stage1_cdp` | 0 | 18.5 | scripts=428 xhr_json=29 |
| `stage1_subdomains` | 124 | 27.5 | 0 found -> 0 live |
| `stage2_ast` | 0 | 0.8 | parsed=298 routes=4 sdks=1 maps=0 |
| `stage2_chunks` | 0 | 47.3 | downloaded=454 public_maps=0 |
