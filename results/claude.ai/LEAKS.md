# AI Leak Hunt Report: `claude.ai`

- **Target:** https://claude.ai/
- **Duration:** `2:16` (135.7s)
- **Chunks Analyzed:** 153 (`files_parsed=15`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 95.3 |
| Stage 2 (Chunks + AST) | 22.8 |
| Stage 3 (Active Prober) | 15.3 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.claude.ai/api/v2/components.json` |
| 200 | `camoufox_xhr` | `https://claude.ai/edge-api/bootstrap?statsig_hashing_algorithm=djb2&growthbook_format=sdk&cache_bust=1&include_system_prompts=false` |
| 200 | `camoufox_xhr` | `https://api.hcaptcha.com/checksiteconfig?v=b6b44e85cc1eb53531ef9ca7730f920e5af63307&host=claude.ai&sitekey=a8086506-2036-46f4-ae50-00d8be805efa&sc=1&swa=1&spst=0` |
| 200 | `camoufox_xhr` | `https://api.hcaptcha.com/checksiteconfig?v=b6b44e85cc1eb53531ef9ca7730f920e5af63307&host=claude.ai&sitekey=f1b21a9c-9100-4022-a928-8d5c29de2e6a&sc=1&swa=1&spst=0` |
| 200 | `camoufox_xhr` | `https://claude.ai/edge-api/client-health/check?platform=web&bundle=1796866266&locale=en-US` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/check?bundle=1796866266&locale=en-US&platform=web` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/check` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/check?EXPR=` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/reload-request` |
| 200 | `probe` | `https://claude.ai/edge-api/bootstrap?cache_bust=1&growthbook_format=sdk&include_system_prompts=false&statsig_hashing_algorithm=djb2` |
| 200 | `probe` | `https://claude.ai/manifest.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://claude.ai/edge-api/bootstrap?statsig_hashing_algorithm=djb2&growthbook_format=sdk&cache_bust=1&include_system_prompts=false` — models: `The model you came for is included in Pro, Max, and Ultra.`; flags: `gated_imports_build_id=3c47669745`, `user`, `values`, `values_hash`; pricing/tier: `auth.office_addin.plans=Claude in {suiteName} is available on Pro, Max, Ultra, T`, `auth.office_addin.plans_only=Claude in {suiteName} is only available on Pro, Max`, `console.login.chat_plan_banner=Have a Pro, Max, or Ultra plan? Log in with your `, `web.billing.cancel.offer_title_priced=Switch to Max · {price}/month`, `web.billing.plan_active_toast=Your {name} plan is active`, `web.billing.prorated_credit=Prorated credit for the remainder of {name} plan`, `web.billing.upgrade_tier_cta=Upgrade to Ultra`, `web.checkout.tier_toggle_label=Choose Max or Ultra`, `web.chrome.plans_faq=Claude in Chrome is available on all paid Claude plans (Pro`, `web.desktop.computer_use_plans=Computer use is available on the Pro, Max, and Ul`; config: web.billing.region_body, web.billing.region_title
- `https://claude.ai/edge-api/bootstrap?cache_bust=1&growthbook_format=sdk&include_system_prompts=false&statsig_hashing_algorithm=djb2` — models: `The model you came for is included in Pro, Max, and Ultra.`, `control`; flags: `gated_imports_build_id=3c47669745`, `user`, `values`, `values_hash`; pricing/tier: `auth.office_addin.plans=Claude in {suiteName} is available on Pro, Max, Ultra, T`, `auth.office_addin.plans_only=Claude in {suiteName} is only available on Pro, Max`, `console.login.chat_plan_banner=Have a Pro, Max, or Ultra plan? Log in with your `, `web.billing.cancel.offer_title_priced=Switch to Max · {price}/month`, `web.billing.plan_active_toast=Your {name} plan is active`, `web.billing.prorated_credit=Prorated credit for the remainder of {name} plan`, `web.billing.upgrade_tier_cta=Upgrade to Ultra`, `web.checkout.tier_toggle_label=Choose Max or Ultra`, `web.chrome.plans_faq=Claude in Chrome is available on all paid Claude plans (Pro`, `web.desktop.computer_use_plans=Computer use is available on the Pro, Max, and Ul`; config: web.billing.region_body, web.billing.region_title, enabled, support_article_url
- `https://claude.ai/manifest.json` — config: start_url, url

- **Agent handoff:** `agent_context.json` (56100 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `472` URLs (`katana_urls.txt`)
- TruffleHog offline scan (1 findings, redacted; detectors: Privacy)
- httpx live-200 verified: `285` URLs (`httpx.jsonl`)
- Subdomain brute/alterx new: brute=`7` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `150` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.2 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 14.5 | scripts=0 xhr_json=1 |
| `stage1_bruteforce` | 0 | 1.2 | new=7 |
| `stage1_alterx` | 0 | 0.4 | candidates=0 |
| `stage1_subdomains` | 0 | 17.1 | degraded(rc=124 subfinder timeout): 7 found -> 7 live |
| `stage1_camoufox` | 0 | 10.4 | mode=camoufox scripts=0 xhr_json=5 |
| `stage1_katana` | 0 | 67.8 | degraded(rc=124 timeout): urls=472 (std=469 headless=3) chunks=225 |
| `stage2_ast` | 0 | 0.4 | parsed=15 routes=4 sdks=0 maps=0 |
| `stage2_webcrack` | 0 | 14.2 | outputs=0 |
| `stage2_trufflehog` | 0 | 3.2 | findings=1 |
| `stage2_chunks` | 0 | 22.8 | downloaded=153 public_maps=0 |
| `stage3_httpx` | 0 | 13.3 | candidates=357 live200=285 |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=1 found200=0 |
