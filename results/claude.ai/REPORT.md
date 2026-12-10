# AI Leak Hunt Report: `claude.ai`

- **Target:** https://claude.ai/
- **Duration:** `5:38` (338.5s)
- **Chunks Analyzed:** 205 (`files_parsed=15`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 0 (Historical Seeds) | 108.1 |
| Stage 1 (CDP + RSC) | 154.2 |
| Stage 2 (Chunks + AST) | 46.0 |
| Stage 3 (Active Prober) | 26.7 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.claude.ai/api/v2/components.json` |
| 200 | `camoufox_xhr` | `https://claude.ai/edge-api/bootstrap?statsig_hashing_algorithm=djb2&growthbook_format=sdk&cache_bust=1&include_system_prompts=false` |
| 200 | `camoufox_xhr` | `https://api.hcaptcha.com/checksiteconfig?v=b6b44e85cc1eb53531ef9ca7730f920e5af63307&host=claude.ai&sitekey=f1b21a9c-9100-4022-a928-8d5c29de2e6a&sc=1&swa=1&spst=0` |
| 200 | `camoufox_xhr` | `https://api.hcaptcha.com/checksiteconfig?v=b6b44e85cc1eb53531ef9ca7730f920e5af63307&host=claude.ai&sitekey=a8086506-2036-46f4-ae50-00d8be805efa&sc=1&swa=1&spst=0` |
| 200 | `camoufox_xhr` | `https://claude.ai/edge-api/client-health/check?platform=web&bundle=1796910145&locale=en-US` |
| 200 | `probe` | `https://claude.ai/manifest.json` |
| 200 | `probe` | `http://claude.ai/robots.txt` |
| 200 | `probe` | `https://claude.ai/robots.txt` |
| 200 | `probe` | `https://www.claude.ai/robots.txt` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/check` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/reload-request` |
| 200 | `probe` | `https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/shell-files-2d482fcf.json` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/check?EXPR=` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/check?bundle=1796910145&locale=en-US&platform=web` |
| 200 | `probe` | `https://claude.ai/edge-api/bootstrap?cache_bust=1&growthbook_format=sdk&include_system_prompts=false&statsig_hashing_algorithm=djb2` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://claude.ai/edge-api/bootstrap?statsig_hashing_algorithm=djb2&growthbook_format=sdk&cache_bust=1&include_system_prompts=false` — models: `The model you came for is included in Pro, Max, and Ultra.`; flags: `gated_imports_build_id=f6ac270f6b`, `user`, `values`, `values_hash`; pricing/tier: `auth.office_addin.plans=Claude in {suiteName} is available on Pro, Max, Ultra, T`, `auth.office_addin.plans_only=Claude in {suiteName} is only available on Pro, Max`, `console.login.chat_plan_banner=Have a Pro, Max, or Ultra plan? Log in with your `, `web.billing.cancel.offer_title_priced=Switch to Max · {price}/month`, `web.billing.plan_active_toast=Your {name} plan is active`, `web.billing.prorated_credit=Prorated credit for the remainder of {name} plan`, `web.billing.upgrade_tier_cta=Upgrade to Ultra`, `web.checkout.tier_toggle_label=Choose Max or Ultra`, `web.chrome.plans_faq=Claude in Chrome is available on all paid Claude plans (Pro`, `web.desktop.computer_use_plans=Computer use is available on the Pro, Max, and Ul`; config: web.billing.region_body, web.billing.region_title
- `https://claude.ai/manifest.json` — config: start_url, url
- `https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/shell-files-2d482fcf.json` — config: host, own-host, on-host, hub-host
- `https://claude.ai/edge-api/bootstrap?cache_bust=1&growthbook_format=sdk&include_system_prompts=false&statsig_hashing_algorithm=djb2` — models: `The model you came for is included in Pro, Max, and Ultra.`, `control`; flags: `gated_imports_build_id=f6ac270f6b`, `user`, `values`, `values_hash`; pricing/tier: `auth.office_addin.plans=Claude in {suiteName} is available on Pro, Max, Ultra, T`, `auth.office_addin.plans_only=Claude in {suiteName} is only available on Pro, Max`, `console.login.chat_plan_banner=Have a Pro, Max, or Ultra plan? Log in with your `, `web.billing.cancel.offer_title_priced=Switch to Max · {price}/month`, `web.billing.plan_active_toast=Your {name} plan is active`, `web.billing.prorated_credit=Prorated credit for the remainder of {name} plan`, `web.billing.upgrade_tier_cta=Upgrade to Ultra`, `web.checkout.tier_toggle_label=Choose Max or Ultra`, `web.chrome.plans_faq=Claude in Chrome is available on all paid Claude plans (Pro`, `web.desktop.computer_use_plans=Computer use is available on the Pro, Max, and Ul`; config: web.billing.region_body, web.billing.region_title, enabled, support_article_url

- **Agent handoff:** `agent_context.json` (149515 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `466` URLs (`katana_urls.txt`)
- TruffleHog offline scan (1 findings, redacted; detectors: Privacy)
- httpx live-200 verified: `150` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `13` (`ferox_words.txt` mined+curated)
- Historical seeds (Wayback/CommonCrawl/waymore/urlfinder/sitemap): `1106` URLs ({'commoncrawl': 1190, 'urlscan': 91}) — live-verified downstream before any claim
- URL inventory: `2020` provenance rows (`all_urls.jsonl` + `all_urls.txt`, deduped)
- Linkfinder endpoint hits: `76`
- Provenance/raw graph: `211` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage0_historical` | 0 | 107.8 | wayback=0 commoncrawl=1190 waymore=0 urlfinder=0 waybackurls=0 urlscan=91 otx=0 warc_recovered=0 total_seeds=1106 |
| `stage0_sitemap` | 0 | 0.3 | sitemaps=2 urls_found=97 |
| `stage1_static_rsc` | 0 | 0.7 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 10.9 | scripts=0 xhr_json=1 |
| `stage1_bruteforce` | 0 | 9.7 | new=0 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_assetfinder` | 0 | 0.0 | new=1 |
| `stage1_amass` | 0 | 0.0 | new=0 (rc=124) |
| `stage1_subdomains` | 0 | 71.5 | 79 found -> 15 live |
| `stage1_camoufox` | 0 | 10.1 | mode=camoufox scripts=0 xhr_json=5 |
| `stage1_katana` | 0 | 71.0 | degraded(rc=124 timeout): urls=466 (std=463 headless=3) chunks=215 |
| `stage1_gospider` | 0 | 0.4 | new_chunks=0 (rc=1) |
| `stage1_scrapy` | 0 | 1.2 | new_chunks=0 (rc=0) |
| `stage2_ast` | 0 | 0.4 | parsed=15 routes=4 sdks=0 maps=0 |
| `stage2_webcrack` | 0 | 15.6 | outputs=0 |
| `stage2_trufflehog` | 0 | 5.2 | findings=1 |
| `stage2_gitleaks` | 0 | 6.9 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 4.4 | findings=0 (rc=0) |
| `stage2_schemafinder` | 0 | 1.6 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_jsluice` | 0 | 0.8 | hits=0 (rc=2) |
| `stage2_linkfinder` | 0 | 0.0 | urls=76 files=15 (in-pipeline regex) |
| `stage2_chunks` | 0 | 46.0 | downloaded=205 public_maps=0 |
| `stage3_httpx` | 0 | 10.5 | candidates=800 live200=150 |
| `stage3_nuclei` | 0 | 0.4 | targets=2 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 11.3 | targets=1 found200=13 |
