# AI Leak Hunt Report: `developers.openai.com`

- **Target:** https://developers.openai.com/codex
- **Duration:** `2:45` (164.7s)
- **Chunks Analyzed:** 85 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 107.1 |
| Stage 2 (Chunks + AST) | 10.6 |
| Stage 3 (Active Prober) | 46.9 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.openai.com/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://learn.chatgpt.com/api/localization/languages?path=%2Fdocs` |
| 200 | `probe` | `https://admin.openai.com/models` |
| 200 | `probe` | `https://admin.openai.com/rest/models/config/v2` |
| 200 | `probe` | `https://admin.openai.com/config` |
| 200 | `probe` | `https://platform.openai.com/manifest.json` |
| 200 | `probe` | `https://developers.openai.com/siwc/llms.txt` |
| 200 | `probe` | `https://developers.openai.com/commerce/llms.txt` |
| 200 | `probe` | `https://developers.openai.com/ads/llms.txt` |
| 200 | `probe` | `https://developers.openai.com/plugins/llms.txt` |
| 200 | `probe` | `https://developers.openai.com/api/llms.txt` |
| 200 | `probe` | `https://developers.openai.com/llms.txt` |
| 200 | `probe` | `https://developers.openai.com/codex/llms.txt` |
| 200 | `probe` | `https://help.openai.com/__manifest` |
| 200 | `probe` | `https://admin.openai.com/` |
| 200 | `probe` | `https://developers.openai.com/workspace-agents/llms.txt` |
| 200 | `probe` | `https://help.openai.com/en/collections/14446186-open-models-gpt-oss` |
| 200 | `probe` | `https://developers.openai.com/rss.xml` |
| 200 | `probe` | `https://platform.openai.com/robots.txt` |
| 200 | `probe` | `https://help.openai.com/` |
| 200 | `probe` | `https://developers.openai.com/robots.txt` |
| 200 | `probe` | `https://help.openai.com/articles/7242626` |
| 200 | `probe` | `https://help.openai.com/articles/6614161` |
| 200 | `probe` | `https://help.openai.com/articles/20001417` |
| 200 | `probe` | `https://help.openai.com/articles/20001410` |
| 200 | `probe` | `https://help.openai.com/articles/11369540` |
| 200 | `probe` | `https://help.openai.com/articles/20001491` |
| 200 | `probe` | `https://help.openai.com/articles/20001508` |
| 200 | `probe` | `https://help.openai.com/articles/20001730` |
| 200 | `probe` | `https://help.openai.com/articles/20001542/` |
| 200 | `probe` | `https://help.openai.com/articles/20001542` |
| 200 | `probe` | `https://help.openai.com/articles/7242626%5C` |
| 200 | `probe` | `https://help.openai.com/articles/6614161%5C` |
| 200 | `probe` | `https://help.openai.com/articles/20001508%5C` |
| 200 | `probe` | `https://help.openai.com/articles/20001417%5C` |
| 200 | `probe` | `https://help.openai.com/articles/20001410%5C` |
| 200 | `probe` | `https://help.openai.com/articles/20001491%5C` |
| 200 | `probe` | `https://help.openai.com/articles/20001542%5C` |
| 200 | `probe` | `https://help.openai.com/en/articles/20001542/` |
| 200 | `probe` | `https://help.openai.com/en/collections/3675931-api` |
| 200 | `probe` | `https://help.openai.com/en/collections/14937394-codex` |
| 200 | `probe` | `https://help.openai.com/en/collections/3742473-chatgpt` |
| 200 | `probe` | `https://help.openai.com/en/collections/20001223-chatgpt-ads` |
| 200 | `probe` | `https://help.openai.com/en/collections/20001370-chatgpt-sites` |
| 200 | `probe` | `https://help.openai.com/en/collections/13193904-secure-sign-in` |
| 200 | `probe` | `https://help.openai.com/en/collections/7835004-chatgpt-business` |
| 200 | `probe` | `https://help.openai.com/en/articles/20001242-chatgpt-for-powerpoint` |
| 200 | `probe` | `https://help.openai.com/en/collections/6864268-privacy-and-policies` |
| 200 | `probe` | `https://help.openai.com/en/collections/5688074-chatgpt-enterprise-and-edu` |
| 200 | `probe` | `https://help.openai.com/en/collections/3943089-account-login-and-billing` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://status.openai.com/api/v2/components.json` — models: `Codex API`, `Codex Web`, `Codex in ChatGPT Desktop`
- `https://learn.chatgpt.com/api/localization/languages?path=%2Fdocs` — config: version
- `https://admin.openai.com/models` — config: continue_url
- `https://admin.openai.com/rest/models/config/v2` — config: continue_url
- `https://admin.openai.com/config` — config: continue_url
- `https://platform.openai.com/manifest.json` — config: start_url
- `https://help.openai.com/__manifest` — config: continue_url, url
- `https://admin.openai.com/` — config: continue_url
- `https://help.openai.com/en/collections/14446186-open-models-gpt-oss` — config: continue_url, url
- `https://help.openai.com/` — config: continue_url, url
- `https://help.openai.com/articles/7242626` — config: continue_url, url
- `https://help.openai.com/articles/6614161` — config: continue_url, url
- `https://help.openai.com/articles/20001417` — config: continue_url, url
- `https://help.openai.com/articles/20001410` — config: continue_url, url
- `https://help.openai.com/articles/11369540` — config: continue_url, url
- `https://help.openai.com/articles/20001491` — config: continue_url, url
- `https://help.openai.com/articles/20001508` — config: continue_url, url
- `https://help.openai.com/articles/20001730` — config: continue_url, url
- `https://help.openai.com/articles/20001542/` — config: continue_url, url

- **Agent handoff:** `agent_context.json` (133466 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes

### Public Sourcemaps (`.js.map`)

- `https://cdn.platform.openai.com/deployments/chatkit/chatkit.js.map`

### Deep-Dig Tool Outputs

- Katana crawl candidates: `1053` URLs (`katana_urls.txt`)
- Sourcemap-unpacked original sources: `16` files (`sourcemaps_unpacked/`, copied into chunks for AST)
- httpx live-200 verified: `449` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `14` (`ferox_words.txt` mined+curated)
- Subdomain brute/alterx new: brute=`19` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `211` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 401 | `https://api.openai.com/v1/responses` |
| 403 | `https://academy.openai.com/public/%5Cu0010%5Cu001f` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.1 | chunks=9 rsc=0 |
| `stage1_cdp` | 0 | 12.7 | scripts=9 xhr_json=2 |
| `stage1_bruteforce` | 0 | 2.0 | new=19 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 24.8 | degraded(rc=124 subfinder timeout): 19 found -> 17 live |
| `stage1_camoufox` | 0 | 13.7 | mode=camoufox scripts=9 xhr_json=3 |
| `stage1_katana` | 0 | 68.6 | degraded(rc=124 timeout): urls=1053 (std=1053 headless=0) chunks=68 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_gitleaks` | 0 | 0.8 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.6 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 10.6 | downloaded=69 public_maps=1 |
| `stage3_httpx` | 0 | 31.2 | candidates=800 live200=449 |
| `stage3_nuclei` | 0 | 0.4 | targets=4 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 6.5 | targets=2 found200=14 |
