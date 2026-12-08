# AI Leak Hunt Report: `higgsfield.ai`

- **Target:** https://higgsfield.ai/
- **Duration:** `2:35` (154.6s)
- **Chunks Analyzed:** 731 (`files_parsed=711`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 45.1 |
| Stage 2 (Chunks + AST) | 39.9 |
| Stage 3 (Active Prober) | 69.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://l10n.higgsfield.ai/l10n/production/r/49b4606782b0451f/routes/en/root.8e9a51e659.json` |
| 200 | `cdp_xhr` | `https://l10n.higgsfield.ai/l10n/production/r/49b4606782b0451f/routes/en/delta.af16f4ae2f.json` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/api/server-time` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/_clerk/v1/client?__clerk_api_version=2026-11-18&_clerk_js_version=6.46.3` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/_clerk/v1/environment?__clerk_api_version=2026-11-18&_clerk_js_version=6.46.3` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/_serverFn/dd4d67fd78e8fe0e12287a2d4b1069885417efa403ad572bdd19c8af122c4951` |
| 200 | `cdp_xhr` | `https://cdn-prod.securiti.ai/consent/cookie_banner/d5cd9017-5f8d-424c-bcf6-60e2f7c90d2f/4fbe0ff0-b1cb-41ad-be6b-389229e23efa/config_active.json` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/contest-participations/config?contest_key=talent_contest` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/cashback/top-up-progress` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/datetime-settings` |
| 200 | `cdp_xhr` | `https://cdn-prod.securiti.ai/consent/cookie_banner/d5cd9017-5f8d-424c-bcf6-60e2f7c90d2f/4fbe0ff0-b1cb-41ad-be6b-389229e23efa/en.json` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/business-unlim/state` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/contests?size=50&contest_type=global` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/hackathons/runtime-contest` |
| 200 | `cdp_xhr` | `https://app.securiti.ai/core/v1/utils/geo/location` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/contests?contest_type=weekly&size=100` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/subscriptions/v2/plans?plan_set_key=ps_a3&with_localization=true` |
| 200 | `cdp_xhr` | `https://cms.higgsfield.ai/notices?lang=en` |
| 200 | `cdp_xhr` | `https://accounts.google.com/gsi/fedcm/config/passive.json` |
| 200 | `cdp_xhr` | `https://google.com/.well-known/web-identity` |
| 200 | `cdp_xhr` | `https://accounts.google.com/gsi/fedcm/listaccounts` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/job-set-types/sign-up-access` |
| 200 | `cdp_xhr` | `https://higgsfield.ai/_serverFn/4dd92214ea1fcdb782328d2057058320672b45b67832bc72ff3bc57d1773cd66` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/job-sets/costs` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/reference-elements/voices?size=33` |
| 200 | `cdp_xhr` | `https://fnf-api-gw.higgsfield.ai/fnf/community/showcases/happy-wan?size=20` |
| 200 | `probe` | `https://higgsfield.ai/api/route-preload-manifest?v=548e0f3a-N_PImdJfjw8kMQuM.js` |
| 200 | `probe` | `https://higgsfield.ai/sitemap-ko.xml` |
| 200 | `probe` | `https://higgsfield.ai/sitemap-es.xml` |
| 200 | `probe` | `https://higgsfield.ai/apps/sitemap.xml` |
| 200 | `probe` | `https://higgsfield.ai/blog/sitemap.xml` |
| 200 | `probe` | `https://higgsfield.ai/academy/sitemap.xml` |
| 200 | `probe` | `https://higgsfield.ai/sitemap-projects.xml` |
| 200 | `probe` | `https://higgsfield.ai/sitemap-marketing.xml` |
| 200 | `probe` | `https://higgsfield.ai/creator-hub/sitemap.xml` |

### Feature Flag SDK Replays

- `posthog` (`https://us.i.posthog.com/decide?v=3`)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Structural AST Model/Codename Maps

- `codename_slug_map` in `1d50515abbcc04f3_548e0f3a-INHGHM7iHnUauhzb.js` (`closedHand, pointingHand, createClosedHand, createPointingHand`)
- `codename_slug_map` in `3950583628d3859f_548e0f3a-nVVBxV8i0XCjgfsx.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `5b58b009c3a6d466_548e0f3a-BwdUMFfPABGH_qTJ.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `6005be7c76e01ac4_548e0f3a-0XRAkewVsiiM78iD.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `7174efcfb649e892_548e0f3a-AUlm_9CtZu_ZYPS1.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `71f71ce4293d2538_548e0f3a-cJ-K-Wzugp8-Rfmp.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `77a783874ecf86db_548e0f3a-6Ga3DgK7VxkZ8KCj.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `c969078d310e87c4_548e0f3a-dsvPkxQ0S1VNqwCH.js` (`chatgpt, claude, claude-code, telegram, cli, photoshop`)
- `codename_slug_map` in `c969078d310e87c4_548e0f3a-dsvPkxQ0S1VNqwCH.js` (`content-factory, gpt-image, shorts-studio, wan, visual-effects, ads-studio`)
- `codename_slug_map` in `c969078d310e87c4_548e0f3a-dsvPkxQ0S1VNqwCH.js` (`try, open-pair, see-all-open-projects, open-academy, see-all-contests, see-all-integrations`)
- `codename_slug_map` in `e6797168d987e4bb_548e0f3a-Rvvi_WYutLPZyQet.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `e6bf74f05a6b0fee_548e0f3a-QI3TeRH1mX0n-oHM.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `e9dcb4d74948a8b4_548e0f3a-b1ZlXQZiWq3QKLBL.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)
- `codename_slug_map` in `e9dcb4d74948a8b4_548e0f3a-b1ZlXQZiWq3QKLBL.js` (`media_input, image_job, video_job, video_input`)
- `codename_slug_map` in `f829a8b798bb726d_548e0f3a-Gc4bnxFCvqd1ODDs.js` (`home, aiModels, agentGuide, billing, billingGuide, cliGuide`)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.9 | chunks=184 rsc=0 |
| `stage1_cdp` | 0 | 26.1 | scripts=731 xhr_json=26 |
| `stage1_subdomains` | 124 | 45.1 | 0 found -> 0 live |
| `stage2_ast` | 0 | 5.7 | parsed=711 routes=58 sdks=1 maps=15 |
| `stage2_chunks` | 0 | 39.9 | downloaded=731 public_maps=0 |
