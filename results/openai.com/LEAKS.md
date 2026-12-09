# AI Leak Hunt Report: `openai.com`

- **Target:** https://openai.com/
- **Duration:** `1:38` (98.5s)
- **Chunks Analyzed:** 168 (`files_parsed=119`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 35.2 |
| Stage 2 (Chunks + AST) | 56.5 |
| Stage 3 (Active Prober) | 5.9 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.openai.com/api/v2/components.json` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/ces/v1/projects/oai/settings` |
| 200 | `camoufox_xhr` | `https://openai.com/backend/gate/3914628198/` |
| 200 | `camoufox_xhr` | `https://openai.com/backend/gate/3157804138/` |
| 200 | `camoufox_xhr` | `https://openai.com/backend/gate/3510127618/` |
| 202 | `camoufox_body` | `https://ab.chatgpt.com/v1/rgstr?k=client-TkMBNbA46IALRLvxaXzViDknf0Zwj24gHWFC8PedoNI&st=javascript-client&sv=3.33.1&t=1796837427477&sid=398202c8-6faf-40d3-b925-83984722fc38&ec=1` |
| 202 | `camoufox_body` | `https://ab.chatgpt.com/v1/rgstr?k=client-TkMBNbA46IALRLvxaXzViDknf0Zwj24gHWFC8PedoNI&st=javascript-client&sv=3.33.1&t=1796837429497&sid=398202c8-6faf-40d3-b925-83984722fc38&ec=1&gz=1` |
| 202 | `camoufox_body` | `https://ab.chatgpt.com/v1/rgstr?k=client-TkMBNbA46IALRLvxaXzViDknf0Zwj24gHWFC8PedoNI&st=javascript-client&sv=3.33.1&t=1796837429670&sid=398202c8-6faf-40d3-b925-83984722fc38&ec=1&gz=1` |
| 200 | `probe` | `https://openai.com/news/rss.xml` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://status.openai.com/api/v2/components.json` — models: `Codex API`, `Codex Web`, `Codex in ChatGPT Desktop`
- `https://chatgpt.com/ces/v1/projects/oai/settings` — config: apiHost

- **Agent handoff:** `agent_context.json` (23300 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `5` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `36` files (in chunks as `wc_*.js`)
- TruffleHog offline scan (1 findings, redacted; detectors: Privacy)
- Provenance/raw graph: `180` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://openai.com/backend/gate/3914628198/` |
| 405 | `https://openai.com/backend/gate/3510127618/` |
| 405 | `https://openai.com/backend/gate/3157804138/` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.1 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 10.9 | scripts=0 xhr_json=1 |
| `stage1_subdomains` | 124 | 15.7 | 0 found -> 0 live |
| `stage1_camoufox` | 0 | 10.1 | mode=camoufox scripts=119 xhr_json=8 |
| `stage1_katana` | 0 | 9.4 | urls=5 chunks=119 |
| `stage2_ast` | 0 | 2.0 | parsed=101 routes=12 sdks=1 maps=0 |
| `stage2_ast` | 0 | 2.0 | parsed=102 routes=12 sdks=1 maps=0 |
| `stage2_webcrack` | 0 | 26.9 | outputs=36 |
| `stage2_ast` | 0 | 2.0 | parsed=119 routes=13 sdks=1 maps=0 |
| `stage2_trufflehog` | 0 | 2.0 | findings=1 |
| `stage2_chunks` | 0 | 56.5 | downloaded=132 public_maps=0 |
| `stage3_httpx` | 2 | 0.4 | candidates=77 live200=0 |
