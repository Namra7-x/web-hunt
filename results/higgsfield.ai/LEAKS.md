# AI Leak Hunt Report: `higgsfield.ai`

- **Target:** https://higgsfield.ai/
- **Duration:** `5:19` (319.1s)
- **Chunks Analyzed:** 1543 (`files_parsed=1319`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 172.4 |
| Stage 2 (Chunks + AST) | 78.6 |
| Stage 3 (Active Prober) | 65.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://l10n.higgsfield.ai/l10n/production/r/c94167f21e602075/routes/en/root.b5fcd8ada4.json` |
| 200 | `cdp_xhr` | `https://l10n.higgsfield.ai/l10n/production/r/c94167f21e602075/routes/en/delta.170ee327e9.json` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/api/server-time` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/_clerk/v1/client?__clerk_api_version=2026-11-18&_clerk_js_version=6.46.3` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/_clerk/v1/environment?__clerk_api_version=2026-11-18&_clerk_js_version=6.46.3` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/_serverFn/dd4d67fd78e8fe0e12287a2d4b1069885417efa403ad572bdd19c8af122c4951` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/cashback/top-up-progress` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/contest-participations/config?contest_key=talent_contest` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/contests?size=50&contest_type=global` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/plans?plan_set_key=ps_a3&with_localization=true` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/business-unlim/state` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/contests?contest_type=weekly&size=100` |
| 200 | `cdp_xhr` | `https://cms.higgsfield.ai/notices?lang=en` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/datetime-settings` |
| 200 | `cdp_xhr` | `https://google.com/.well-known/web-identity` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/user/meta` |
| 200 | `cdp_xhr` | `https://pricing.higgsfield.ai/v2/pricing-config?planVersion=latest&locale=en` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/job-sets/costs` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/plan-benefits` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/compare?plan_set_key=ps_a3&billing_period=annual&with_localization=true` |
| 401 | `cdp_body` | `https://fnf-api-gw.higgsfield.ai/fnf/cashback/boosters` |
| 200 | `probe` | `https://higgsfield.ai/llms.txt` |
| 200 | `probe` | `https://higgsfield.ai/manifest.webmanifest` |
| 200 | `probe` | `https://higgsfield.ai/auxiliary/mobile-chunk-sw-config.json` |
| 200 | `probe` | `https://higgsfield.ai/api/mobile-route-preload-manifest` |
| 200 | `probe` | `https://higgsfield.ai/api/drama-route-preload-manifest` |
| 200 | `probe` | `https://higgsfield.ai/api/route-preload-manifest` |
| 200 | `probe` | `https://higgsfield.ai/api/route-preload-manifest?v=1cba634f-QUZRn11TNGGGuroG.js` |
| 200 | `probe` | `https://pricing.higgsfield.ai/v2/pricing-config?locale=en&planVersion=latest` |
| 200 | `probe` | `https://higgsfield.ai/robots.txt` |
| 200 | `probe` | `https://higgsfield.ai/blog/rss.xml` |
| 200 | `probe` | `http://json-schema.org/draft-04/schema` |
| 200 | `probe` | `http://json-schema.org/draft-07/schema` |

### Feature Flag SDK Replays

- `posthog` (`https://eu.posthog.com/decide?v=3`)

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://higgsfield.ai/_clerk/v1/environment?__clerk_api_version=2026-11-18&_clerk_js_version=6.46.3` — flags: `experimental_force_oauth_first`; pricing/tier: `has_paid_plans=False`, `strategy=oauth_microsoft`, `strategy=oauth_google`, `strategy=oauth_github`, `strategy=oauth_chatgpt`, `strategy=oauth_apple`, `create_organizations_limit=1`, `preferred_sign_in_strategy=otp`; config: minimum_supported_version, enabled, user_api_keys_enabled, orgs_api_keys_enabled, logo_url, captcha_enabled, legal_consent_enabled, instance_environment_type, logo_image_url, favicon_image_url
- `https://fnf-api-gw.higgsfield.ai/fnf/contest-participations/config?contest_key=talent_contest` — config: rules_version
- `https://fnf-api-gw.higgsfield.ai/fnf/contests?size=50&contest_type=global` — models: `98d90e17-8e95-4a7f-b9db-633ebb4aea44`, `make-your-action-scene`, `78c11281-082a-415e-a950-d5793d6101f6`, `higgsfield-seedance-2-contest`, `4263b5fb-fead-441d-aa37-62f8aa367aa1`, `higgsfield-global-film-festival`, `7834f30d-cfbf-4a1e-9d29-a2373b581c26`, `talent-contest`; config: logo_url, redirect_url, avatar_url, background_url
- `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/plans?plan_set_key=ps_a3&with_localization=true` — pricing/tier: `plan_type=scale`, `credits=2500`, `price_id=price_1UBVbiCmk0pn4HuHtvJzXVRL`, `original_price=258000`, `original_monthly_price=21500`, `final_price=180007`, `final_monthly_price=15001`, `renew_price=180007`, `renew_monthly_price=15001`, `price_id=price_1UBVamCmk0pn4HuHbYjsS8HC`
- `https://fnf-api-gw.higgsfield.ai/fnf/business-unlim/state` — models: `Seedance 2.5`, `Seedance 2.0`, `Kling 3.0`, `Seedream 5.0 Pro`, `Nano Banana Pro`; pricing/tier: `plan_type=scale`, `plan_type=team`
- `https://fnf-api-gw.higgsfield.ai/fnf/contests?contest_type=weekly&size=100` — models: `f7da3c6a-4aa4-4aef-bff6-fab0e1ec3745`, `wcc-impossible-camera`, `3d9d77c7-728e-4aa1-bbe1-02a42178a0bb`, `wcc-the-place-you-know`, `9041f6e3-e900-4c65-9e18-58ff3f543e7d`, `wcc-the-whole-scene`, `64d7317b-ed8b-4a55-bec9-4f3708a12e3b`, `wcc-without-a-word`, `ffd7dd83-2978-449d-8be2-1619432165c7`, `wcc-the-escape`, `1a49ccb9-559a-4a8b-9885-bcadb50a488a`, `wcc-the-fixed-frame`, `0eafd701-97fb-48d7-979c-ded88c4836bd`, `wcc-before-they-meet`, `4a058ea1-07e9-49f3-9e34-5b493f773216`; config: logo_url, redirect_url, avatar_url
- `https://cms.higgsfield.ai/notices?lang=en` — models: `info`, `kling-v2-1-master`, `seedance_2_0_fast`, `kling-v2-1`, `warning`
- `https://fnf-api-gw.higgsfield.ai/fnf/datetime-settings` — pricing/tier: `plan_type=scale`, `plan_type=team`, `plan_type=ultra`, `plan_type=secret`, `plan_type=max`, `plan_type=creator`, `plan_type=ultimate`, `plan_type=plus`, `plan_type=pro`, `credits=40`
- `https://google.com/.well-known/web-identity` — config: provider_urls, accounts_endpoint, login_url
- `https://fnf-api-gw.higgsfield.ai/fnf/user/meta` — config: region_code
- `https://pricing.higgsfield.ai/v2/pricing-config?planVersion=latest&locale=en` — pricing/tier: `priceSuffix=pay once, non-recurring`, `fixedCreditsText=Fixed amount of 40 credits for 2 days`, `price=0`; config: versions
- `https://fnf-api-gw.higgsfield.ai/fnf/job-sets/costs` — models: `video_edit`, `seed_audio_1_5`, `elevenlabs`, `qwen_audio_tts`, `cozy_voice`, `vibe_voice`, `seed_speech`, `minimax`, `music_v2_5`, `music_v2`, `music_v1`, `sunburst`, `flare`, `utility_vector`, `vector`; pricing/tier: `cost_per_second=6`, `original_cost_per_second=6`, `cost_per_second=5`, `original_cost_per_second=5`, `cost_per_second=2.5`, `original_cost_per_second=2.5`, `cost_per_second=2`, `original_cost_per_second=2`, `base_credits=0`, `cost_per_second=14.5`; config: version
- `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/plan-benefits` — models: `Seedance 2.5`, `Seedance 2.0`; pricing/tier: `plan_type=enterprise`, `plan_type=scale`, `credits_per_seat=1250`, `credits_rollover=True`, `plan_type=team`, `credits_per_seat=400`, `credits_rollover=False`, `plan_type=max`, `plan_type=ultra`, `plan_type=plus`; config: schema_version
- `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/compare?plan_set_key=ps_a3&billing_period=annual&with_localization=true` — models: `access-features`, `credits-usage`, `character`, `lipsync-studio`, `image`, `video`; pricing/tier: `plan_set_key=ps_a3`, `plan_type=scale`, `credits=2500`, `price_id=price_1UBVbiCmk0pn4HuHtvJzXVRL`, `original_price=258000`, `original_monthly_price=21500`, `final_price=180007`, `final_monthly_price=15001`, `renew_price=180007`, `renew_monthly_price=15001`
- `https://higgsfield.ai/manifest.webmanifest` — config: start_url, url
- `https://higgsfield.ai/auxiliary/mobile-chunk-sw-config.json` — config: enabled
- `https://higgsfield.ai/api/route-preload-manifest` — config: /_private/ai-host
- `https://higgsfield.ai/api/route-preload-manifest?v=1cba634f-QUZRn11TNGGGuroG.js` — config: /_private/ai-host
- `https://pricing.higgsfield.ai/v2/pricing-config?locale=en&planVersion=latest` — pricing/tier: `priceSuffix=pay once, non-recurring`, `fixedCreditsText=Fixed amount of 40 credits for 2 days`, `price=0`; config: versions
- `posthog` via `https://eu.posthog.com/decide?v=3` — flags: `errorsWhileComputingFlags`

- **Agent handoff:** `agent_context.json` (807959 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `3749` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `20` files (in chunks as `wc_*.js`)
- TruffleHog offline scan (4 findings, redacted; detectors: NpmToken)
- httpx live-200 verified: `677` URLs (`httpx.jsonl`)
- Subdomain brute/alterx new: brute=`18` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `1993` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Structural AST Model/Codename Maps

- `codename_slug_map` in `1f65182cbd64f6c0_1cba634f-HRInKrp25mksvBqL.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `6bfb55866a322383_0d165153-vVoRxFFMK-whQxyu.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `8c86eb2318d69dcf_1cba634f-LRzDQZ_3XeXfCrKt.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 403 | `https://x.com/higgsfield` |
| 403 | `https://images.higgs.ai/` |
| 405 | `https://fresnel.vimeocdn.com/` |
| 401 | `https://mcp.higgsfield.ai/mcp` |
| 401 | `https://fnf-api-gw.higgsfield.ai/fnf` |
| 403 | `https://d8j0ntlcm91z4.cloudfront.net/` |
| 403 | `https://d19seccpol3qbf.cloudfront.net/` |
| 403 | `https://d1uzprivsrsgwf.cloudfront.net/` |
| 403 | `https://fnf-device-auth.higgsfield.ai/` |
| 403 | `https://d28lhcrx5qdowv.cloudfront.net/` |
| 403 | `https://d1xarpci4ikg0w.cloudfront.net/` |
| 403 | `https://d276s3zg8h21b2.cloudfront.net/` |
| 403 | `https://d29nkk4626dxhc.cloudfront.net/` |
| 403 | `https://d3snorpfx4xhv8.cloudfront.net/` |
| 403 | `https://d30d7anzgyxsrg.cloudfront.net/` |
| 403 | `https://d2ol7oe51mr4n9.cloudfront.net/` |
| 403 | `https://d3u0tzju9qaucj.cloudfront.net/` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.4 | chunks=187 rsc=0 |
| `stage1_bruteforce` | 0 | 2.5 | new=18 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 19.2 | degraded(rc=124 subfinder timeout): 18 found -> 18 live |
| `stage1_cdp` | 0 | 21.7 | scripts=431 xhr_json=27 |
| `stage1_katana` | 0 | 150.7 | degraded(rc=124 timeout): urls=3749 (std=866 headless=2883) chunks=2243 |
| `stage2_ast` | 0 | 3.2 | parsed=1313 routes=39 sdks=1 maps=3 |
| `stage2_webcrack` | 0 | 31.0 | outputs=20 |
| `stage2_ast` | 0 | 3.2 | parsed=1319 routes=39 sdks=1 maps=3 |
| `stage2_trufflehog` | 0 | 2.8 | findings=4 |
| `stage2_chunks` | 0 | 78.6 | downloaded=1523 public_maps=0 |
| `stage3_httpx` | 0 | 6.5 | candidates=800 live200=677 |
| `stage3_feroxbuster` | 0 | 0.5 | degraded(rc=124/2): targets=1 found200=0 |
