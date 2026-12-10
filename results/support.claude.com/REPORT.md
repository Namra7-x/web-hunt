# AI Leak Hunt Report: `support.claude.com`

- **Target:** https://support.claude.com/
- **Duration:** `3:49` (228.6s)
- **Chunks Analyzed:** 8 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 184.8 |
| Stage 2 (Chunks + AST) | 4.3 |
| Stage 3 (Active Prober) | 39.4 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.claude.com/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://support.claude.com/en/collections/5370014-claude-api-and-console.json` |
| 200 | `camoufox_xhr` | `https://api-iam.intercom.io/messenger/web/launcher_settings` |
| 200 | `camoufox_xhr` | `https://api-iam.intercom.io/messenger/web/ping` |
| 200 | `probe` | `https://support.claude.com/manifest.webmanifest` |
| 200 | `probe` | `https://support.claude.com/en/collections/14445694-claude-code.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://support.claude.com/en/collections/5370014-claude-api-and-console.json` — models: `claude-api-and-console`, `api-and-distillation`, `api-prompt-design`, `api-faq`, `api-troubleshooting`, `pricing-and-billing`, `claude-api-usage-and-best-practices`, `use-the-claude-api-and-console`; config: iconUrl, url, canonicalUrl, absoluteUrl
- `https://api-iam.intercom.io/messenger/web/launcher_settings` — config: instant_boot_enabled, launcher_logo_url, launcher_logo_dark_url, messenger_mode_switcher_enabled
- `https://api-iam.intercom.io/messenger/web/ping` — flags: `cookie_secure_flag`; pricing/tier: `single_page_app_rate_limiting=False`, `asana_limit_uploads_to_5mb=False`, `success_plan_rename=False`; config: messenger_security_enabled, new_mobile_notifications_enabled, url_based_client_matching, smart_suggestion_impressions_enabled, fin_latency_messenger_header_revamp_enabled, hide_page_url, logo_url, logo_dark_url, enabled, image_url
- `https://support.claude.com/manifest.webmanifest` — config: start_url
- `https://support.claude.com/en/collections/14445694-claude-code.json` — models: `claude-code`, `launch-guides`; config: iconUrl, url, canonicalUrl, absoluteUrl

- **Agent handoff:** `agent_context.json` (45042 bytes) + `top_chunks/` (6 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1907` URLs (`katana_urls.txt`)
- httpx live-200 verified: `791` URLs (`httpx.jsonl`)
- Subdomain brute/alterx new: brute=`11` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `9` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 4.0 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 12.2 | scripts=0 xhr_json=2 |
| `stage1_bruteforce` | 0 | 7.2 | new=11 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 24.0 | degraded(rc=124 subfinder timeout): 11 found -> 11 live |
| `stage1_camoufox` | 0 | 10.1 | mode=camoufox scripts=0 xhr_json=4 |
| `stage1_katana` | 0 | 150.8 | degraded(rc=124 timeout): urls=1907 (std=1326 headless=581) chunks=3 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_gitleaks` | 0 | 0.8 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 0.8 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 4.3 | downloaded=8 public_maps=0 |
| `stage3_httpx` | 0 | 26.3 | candidates=800 live200=791 |
| `stage3_nuclei` | 0 | 0.4 | targets=2 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 2.0 | targets=1 found200=0 |
