# AI Leak Hunt Report: `openai.com`

- **Target:** https://openai.com/
- **Duration:** `2:49` (169.5s)
- **Chunks Analyzed:** 173 (`files_parsed=132`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 99.4 |
| Stage 2 (Chunks + AST) | 47.8 |
| Stage 3 (Active Prober) | 21.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.openai.com/api/v2/components.json` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/ces/v1/projects/oai/settings` |
| 200 | `camoufox_xhr` | `https://openai.com/backend/gate/3510127618/` |
| 200 | `camoufox_xhr` | `https://openai.com/backend/gate/3914628198/` |
| 200 | `camoufox_xhr` | `https://openai.com/backend/gate/3157804138/` |
| 202 | `camoufox_body` | `https://ab.chatgpt.com/v1/rgstr?k=client-TkMBNbA46IALRLvxaXzViDknf0Zwj24gHWFC8PedoNI&st=javascript-client&sv=3.33.1&t=1796884409567&sid=203487c6-36bb-4df1-b6aa-7bc9fd85ab6a&ec=1` |
| 202 | `camoufox_body` | `https://ab.chatgpt.com/v1/rgstr?k=client-TkMBNbA46IALRLvxaXzViDknf0Zwj24gHWFC8PedoNI&st=javascript-client&sv=3.33.1&t=1796884410645&sid=203487c6-36bb-4df1-b6aa-7bc9fd85ab6a&ec=1` |
| 202 | `camoufox_body` | `https://ab.chatgpt.com/v1/rgstr?k=client-TkMBNbA46IALRLvxaXzViDknf0Zwj24gHWFC8PedoNI&st=javascript-client&sv=3.33.1&t=1796884411215&sid=203487c6-36bb-4df1-b6aa-7bc9fd85ab6a&ec=1&gz=1` |
| 200 | `probe` | `https://admin.openai.com/` |
| 200 | `probe` | `https://help.openai.com/` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://status.openai.com/api/v2/components.json` — models: `Codex API`, `Codex Web`, `Codex in ChatGPT Desktop`
- `https://chatgpt.com/ces/v1/projects/oai/settings` — config: apiHost
- `https://admin.openai.com/` — config: continue_url
- `https://help.openai.com/` — config: continue_url, url

- **Agent handoff:** `agent_context.json` (24588 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `635` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `34` files (in chunks as `wc_*.js`)
- TruffleHog offline scan (1 findings, redacted; detectors: Privacy)
- httpx live-200 verified: `367` URLs (`httpx.jsonl`)
- Subdomain brute/alterx new: brute=`19` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `188` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://openai.com/backend/gate/3157804138/` |
| 405 | `https://openai.com/backend/gate/3510127618/` |
| 405 | `https://openai.com/backend/gate/3914628198/` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.2 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 11.3 | scripts=0 xhr_json=1 |
| `stage1_bruteforce` | 0 | 1.6 | new=19 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 18.3 | degraded(rc=124 subfinder timeout): 19 found -> 19 live |
| `stage1_camoufox` | 0 | 12.1 | mode=camoufox scripts=123 xhr_json=8 |
| `stage1_katana` | 0 | 69.0 | degraded(rc=124 timeout): urls=635 (std=631 headless=4) chunks=159 |
| `stage2_ast` | 0 | 1.6 | parsed=114 routes=15 sdks=1 maps=0 |
| `stage2_ast` | 0 | 1.6 | parsed=116 routes=15 sdks=1 maps=0 |
| `stage2_webcrack` | 0 | 22.2 | outputs=34 |
| `stage2_ast` | 0 | 1.6 | parsed=132 routes=15 sdks=1 maps=0 |
| `stage2_trufflehog` | 0 | 2.0 | findings=1 |
| `stage2_chunks` | 0 | 47.8 | downloaded=139 public_maps=0 |
| `stage3_httpx` | 0 | 13.7 | candidates=526 live200=367 |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=2 found200=0 |
