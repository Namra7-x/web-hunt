# AI Leak Hunt Report: `chatgpt.com`

- **Target:** https://chatgpt.com/
- **Duration:** `2:46` (165.6s)
- **Chunks Analyzed:** 703 (`files_parsed=507`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 112.3 |
| Stage 2 (Chunks + AST) | 47.2 |
| Stage 3 (Active Prober) | 4.9 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `camoufox_xhr` | `https://chatgpt.com/unauth-mweb/conversation/prepare` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/unauth-mweb/sentinel/chat-requirements/prepare` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/api/auth/account-picker` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/backend-anon/beacons/home?product=chatgpt` |
| 200 | `probe` | `https://chatgpt.com/unauth-mweb/manifest.json` |
| 200 | `probe` | `https://chatgpt.com/unauth-mweb/events/ces-config` |
| 200 | `probe` | `https://chatgpt.com/writing-tools-sitemap.xml` |
| 200 | `probe` | `https://chatgpt.com/_mobile/handoff-assets` |
| 200 | `probe` | `https://chatgpt.com/marketing-sitemap.xml` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://chatgpt.com/unauth-mweb/conversation/prepare` — config: prepare_cadence_enabled
- `https://chatgpt.com/unauth-mweb/manifest.json` — config: start_url, url
- `https://chatgpt.com/unauth-mweb/events/ces-config` — models: `codex_profile_signed_out_action`

- **Agent handoff:** `agent_context.json` (120145 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `909` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `19` files (in chunks as `wc_*.js`)
- Provenance/raw graph: `700` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://chatgpt.com/api/inline-auth/finalize` |
| 405 | `https://chatgpt.com/api/inline-auth/verify-otp` |
| 405 | `https://chatgpt.com/api/inline-auth/start` |
| 405 | `https://chatgpt.com/ces/v1/t` |
| 405 | `https://chatgpt.com/ces/v1/log_event` |
| 405 | `https://chatgpt.com/unauth-mweb/events/page-view` |
| 405 | `https://chatgpt.com/backend-anon/beacons/event` |
| 405 | `https://chatgpt.com/unauth-mweb/events/performance` |
| 405 | `https://chatgpt.com/unauth-mweb/events/statsc/flush` |
| 405 | `https://chatgpt.com/unauth-mweb/events/business` |
| 405 | `https://chatgpt.com/unauth-mweb/conversation/prepare` |
| 405 | `https://chatgpt.com/unauth-mweb/sentinel/chat-requirements/prepare` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.9 | chunks=7 rsc=0 |
| `stage1_subdomains` | 0 | 8.9 | 84 found -> 60 live |
| `stage1_cdp` | 0 | 12.1 | scripts=7 xhr_json=0 |
| `stage1_camoufox` | 0 | 10.1 | mode=camoufox scripts=178 xhr_json=4 |
| `stage1_katana` | 124 | 90.1 | urls=909 chunks=663 |
| `stage2_ast` | 0 | 1.2 | parsed=489 routes=7 sdks=0 maps=0 |
| `stage2_ast` | 0 | 1.2 | parsed=489 routes=7 sdks=0 maps=0 |
| `stage2_webcrack` | 0 | 18.4 | outputs=19 |
| `stage2_ast` | 0 | 1.6 | parsed=507 routes=7 sdks=0 maps=0 |
| `stage2_trufflehog` | 0 | 2.4 | findings=0 |
| `stage2_chunks` | 0 | 47.2 | downloaded=684 public_maps=0 |
| `stage3_httpx` | 2 | 0.4 | candidates=800 live200=0 |
