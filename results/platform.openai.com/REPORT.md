# AI Leak Hunt Report: `platform.openai.com`

- **Target:** https://platform.openai.com/
- **Duration:** `2:08` (127.9s)
- **Chunks Analyzed:** 329 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 49.6 |
| Stage 2 (Chunks + AST) | 26.7 |
| Stage 3 (Active Prober) | 50.7 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.openai.com/api/v2/components.json` |
| 200 | `camoufox_xhr` | `https://ab.chatgpt.com/v1/initialize?k=client-szGQzTeJi9S7McyQgmiuvyuQQaPxU3Ed9SDREVVOlPI&st=javascript-client&sv=3.33.1&t=1796911064784&sid=be54deb8-1f1e-4340-8535-e55f35c2084a&se=1` |
| 200 | `camoufox_xhr` | `https://auth.openai.com/api/accounts/session/account-picker?client_id=app_2SKx67EdpoN0G6j64rFvigXD` |
| 200 | `camoufox_xhr` | `https://api.openai.com/compliance/cookie_requirements` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/ces/v1/projects/oai/settings` |
| 200 | `probe` | `https://admin.openai.com/` |
| 200 | `probe` | `https://admin.openai.com/config` |
| 200 | `probe` | `https://admin.openai.com/rest/models/config/v2` |
| 200 | `probe` | `https://developers.openai.com/llms.txt` |
| 200 | `probe` | `https://platform.openai.com/robots.txt` |
| 200 | `probe` | `https://developers.openai.com/robots.txt` |
| 200 | `probe` | `https://developers.openai.com/llms-full.txt` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://status.openai.com/api/v2/components.json` — models: `Codex API`, `Codex Web`, `Codex in ChatGPT Desktop`
- `https://ab.chatgpt.com/v1/initialize?k=client-szGQzTeJi9S7McyQgmiuvyuQQaPxU3Ed9SDREVVOlPI&st=javascript-client&sv=3.33.1&t=1796911064784&sid=be54deb8-1f1e-4340-8535-e55f35c2084a&se=1` — models: `gpt-4o-mini`, `control`, `codex`, `default`; flags: `is_experiment_active`, `is_user_in_experiment`, `allocated_experiment_name=387752763`, `gate=566128514`, `gateValue=true`, `gate=749124420`, `gateValue=false`, `gate=4038001028`, `gate=2067628123`, `gate=646107318`, `gate=2376146621`, `purchase_home_beacon_experiment_enabled`, `gate=3799260860`, `allocated_experiment_name=996409096`, `gate=2347817392`; pricing/tier: `session_recording_rate=1.0`, `no_auth_soft_rate_limit=5`, `no_auth_soft_rate_limit_cooldown_ms=0`, `no_auth_hard_rate_limit=1200`, `no_auth_banner_signup_rate_limit=3`, `is_no_auth_soft_rate_limit_modal_enabled=True`, `summarizer_chunk_char_limit=0`, `select_billing_plan_card_on_summary=False`, `name_char_limit=20`, `integrated-ux-start-talking-prompt=True`; config: enabled_log_event_compression, osVersion, os_version, browser_version, browserVersion, version, is_inline_summarizer_enabled, is-enabled, is_message_prompt_enabled, is_new_sharing_preview_enabled
- `https://chatgpt.com/ces/v1/projects/oai/settings` — config: apiHost
- `https://admin.openai.com/` — config: continue_url
- `https://admin.openai.com/config` — config: continue_url
- `https://admin.openai.com/rest/models/config/v2` — config: continue_url

- **Agent handoff:** `agent_context.json` (544390 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1239` URLs (`katana_urls.txt`)
- Gitleaks offline scan (2 findings, redacted; rules: generic-api-key)
- httpx live-200 verified: `782` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `52` (`ferox_words.txt` mined+curated)
- Subdomain brute/alterx new: brute=`3` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `334` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.5 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 13.7 | scripts=0 xhr_json=1 |
| `stage1_bruteforce` | 0 | 1.2 | new=3 |
| `stage1_alterx` | 0 | 0.4 | candidates=0 |
| `stage1_subdomains` | 0 | 20.3 | degraded(rc=124 subfinder timeout): 428 found -> 158 live |
| `stage1_camoufox` | 0 | 10.4 | mode=camoufox scripts=151 xhr_json=5 |
| `stage1_katana` | 0 | 18.9 | urls=1239 (std=1235 headless=4) chunks=959 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_gitleaks` | 0 | 0.8 | findings=2 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 2.0 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 26.7 | downloaded=329 public_maps=0 |
| `stage3_httpx` | 0 | 10.5 | candidates=800 live200=782 |
| `stage3_nuclei` | 0 | 0.4 | targets=5 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 22.5 | targets=3 found200=52 |
