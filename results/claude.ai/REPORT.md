# AI Leak Hunt Report: `claude.ai`

- **Target:** https://claude.ai/code
- **Duration:** `1:02` (61.7s)
- **Chunks Analyzed:** 38 (`files_parsed=15`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 48.2 |
| Stage 2 (Chunks + AST) | 5.8 |
| Stage 3 (Active Prober) | 7.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.claude.ai/api/v2/components.json` |
| 200 | `camoufox_xhr` | `https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/shell-files-d7401efa.json` |
| 200 | `camoufox_xhr` | `https://claude.ai/edge-api/bootstrap?statsig_hashing_algorithm=djb2&growthbook_format=sdk&cache_bust=1&include_system_prompts=false&model_selector_texts=safeguard_fallback_notices:cowork&model_selector_texts=safeguard_fallback_notices:ccd&model_selector_texts=safeguard_fallback_notices:ccr&model_selector_texts=safeguard_fallback_notices:code&model_selector_texts=safeguard_fallback_notices:code_projects_coordinator&model_selector_texts=safeguard_fallback_notices:code_projects_threads&model_selector_texts=safeguard_fallback_notices:chrome&model_selector_texts=safeguard_fallback_notices:claude_security&model_selector_texts=limit_notices:code` |
| 200 | `camoufox_xhr` | `https://claude.ai/edge-api/client-health/check?platform=web&bundle=1796894928&locale=en-US` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/check` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/check?bundle=1796894928&locale=en-US&platform=web` |
| 200 | `probe` | `https://claude.ai/edge-api/client-health/reload-request` |
| 200 | `probe` | `https://claude.ai/manifest.json` |
| 200 | `probe` | `https://claude.ai/robots.txt` |
| 200 | `probe` | `https://claude.ai/edge-api/bootstrap?cache_bust=1&growthbook_format=sdk&include_system_prompts=false&model_selector_texts=limit_notices%3Acode&model_selector_texts=safeguard_fallback_notices%3Accd&model_selector_texts=safeguard_fallback_notices%3Accr&model_selector_texts=safeguard_fallback_notices%3Achrome&model_selector_texts=safeguard_fallback_notices%3Aclaude_security&model_selector_texts=safeguard_fallback_notices%3Acode&model_selector_texts=safeguard_fallback_notices%3Acode_projects_coordinator&model_selector_texts=safeguard_fallback_notices%3Acode_projects_threads&model_selector_texts=safeguard_fallback_notices%3Acowork&statsig_hashing_algorithm=djb2` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://assets-proxy.anthropic.com/claude-ai/v2/assets/v1/shell-files-d7401efa.json` — config: host, own-host, on-host, hub-host
- `https://claude.ai/edge-api/bootstrap?statsig_hashing_algorithm=djb2&growthbook_format=sdk&cache_bust=1&include_system_prompts=false&model_selector_texts=safeguard_fallback_notices:cowork&model_selector_texts=safeguard_fallback_notices:ccd&model_selector_texts=safeguard_fallback_notices:ccr&model_selector_texts=safeguard_fallback_notices:code&model_selector_texts=safeguard_fallback_notices:code_projects_coordinator&model_selector_texts=safeguard_fallback_notices:code_projects_threads&model_selector_texts=safeguard_fallback_notices:chrome&model_selector_texts=safeguard_fallback_notices:claude_security&model_selector_texts=limit_notices:code` — models: `The model you came for is included in Pro, Max, and Ultra.`; flags: `gated_imports_build_id=faf5880aff`, `user`, `values`, `values_hash`; pricing/tier: `auth.office_addin.plans=Claude in {suiteName} is available on Pro, Max, Ultra, T`, `auth.office_addin.plans_only=Claude in {suiteName} is only available on Pro, Max`, `console.login.chat_plan_banner=Have a Pro, Max, or Ultra plan? Log in with your `, `web.billing.cancel.offer_title_priced=Switch to Max · {price}/month`, `web.billing.plan_active_toast=Your {name} plan is active`, `web.billing.prorated_credit=Prorated credit for the remainder of {name} plan`, `web.billing.upgrade_tier_cta=Upgrade to Ultra`, `web.checkout.tier_toggle_label=Choose Max or Ultra`, `web.chrome.plans_faq=Claude in Chrome is available on all paid Claude plans (Pro`, `web.desktop.computer_use_plans=Computer use is available on the Pro, Max, and Ul`; config: web.billing.region_body, web.billing.region_title
- `https://claude.ai/manifest.json` — config: start_url, url
- `https://claude.ai/edge-api/bootstrap?cache_bust=1&growthbook_format=sdk&include_system_prompts=false&model_selector_texts=limit_notices%3Acode&model_selector_texts=safeguard_fallback_notices%3Accd&model_selector_texts=safeguard_fallback_notices%3Accr&model_selector_texts=safeguard_fallback_notices%3Achrome&model_selector_texts=safeguard_fallback_notices%3Aclaude_security&model_selector_texts=safeguard_fallback_notices%3Acode&model_selector_texts=safeguard_fallback_notices%3Acode_projects_coordinator&model_selector_texts=safeguard_fallback_notices%3Acode_projects_threads&model_selector_texts=safeguard_fallback_notices%3Acowork&statsig_hashing_algorithm=djb2` — models: `The model you came for is included in Pro, Max, and Ultra.`, `control`; flags: `gated_imports_build_id=faf5880aff`, `user`, `values`, `values_hash`; pricing/tier: `auth.office_addin.plans=Claude in {suiteName} is available on Pro, Max, Ultra, T`, `auth.office_addin.plans_only=Claude in {suiteName} is only available on Pro, Max`, `console.login.chat_plan_banner=Have a Pro, Max, or Ultra plan? Log in with your `, `web.billing.cancel.offer_title_priced=Switch to Max · {price}/month`, `web.billing.plan_active_toast=Your {name} plan is active`, `web.billing.prorated_credit=Prorated credit for the remainder of {name} plan`, `web.billing.upgrade_tier_cta=Upgrade to Ultra`, `web.checkout.tier_toggle_label=Choose Max or Ultra`, `web.chrome.plans_faq=Claude in Chrome is available on all paid Claude plans (Pro`, `web.desktop.computer_use_plans=Computer use is available on the Pro, Max, and Ul`; config: web.billing.region_body, web.billing.region_title, enabled, support_article_url

- **Agent handoff:** `agent_context.json` (148334 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `4` URLs (`katana_urls.txt`)
- httpx live-200 verified: `12` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `6` (`ferox_words.txt` mined+curated)
- Subdomain brute/alterx new: brute=`7` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `12` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.6 | chunks=1 rsc=0 |
| `stage1_cdp` | 0 | 10.9 | scripts=1 xhr_json=1 |
| `stage1_bruteforce` | 0 | 6.1 | new=7 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 25.6 | degraded(rc=124 subfinder timeout): 7 found -> 7 live |
| `stage1_camoufox` | 0 | 11.4 | mode=camoufox scripts=1 xhr_json=4 |
| `stage1_katana` | 0 | 11.3 | urls=4 (std=1 headless=3) chunks=1 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=15 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_gitleaks` | 0 | 0.8 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.2 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 5.8 | downloaded=38 public_maps=0 |
| `stage3_httpx` | 0 | 2.0 | candidates=23 live200=12 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 4.1 | targets=1 found200=6 |
