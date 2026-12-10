# AI Leak Hunt Report: `chatgpt.com`

- **Target:** https://chatgpt.com/
- **Duration:** `3:05` (185.3s)
- **Chunks Analyzed:** 712 (`files_parsed=534`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 120.0 |
| Stage 2 (Chunks + AST) | 38.4 |
| Stage 3 (Active Prober) | 25.9 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `camoufox_xhr` | `https://chatgpt.com/unauth-mweb/sentinel/chat-requirements/prepare` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/unauth-mweb/conversation/prepare` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/api/auth/account-picker` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/unauth-mweb/events/ces-config` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/backend-anon/beacons/home?product=chatgpt` |
| 200 | `probe` | `https://chatgpt.com/unauth-mweb/manifest.json` |
| 200 | `probe` | `https://chatgpt.com/api/auth/session` |
| 200 | `probe` | `https://chatgpt.com/_mobile/handoff-assets` |
| 200 | `probe` | `https://chatgpt.com/marketing-sitemap.xml` |
| 200 | `probe` | `https://chatgpt.com/writing-tools-sitemap.xml` |
| 200 | `probe` | `https://chatgpt.com/auth/remote-control/start` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://chatgpt.com/unauth-mweb/conversation/prepare` — config: prepare_cadence_enabled
- `https://chatgpt.com/unauth-mweb/events/ces-config` — models: `codex_profile_signed_out_action`
- `https://chatgpt.com/unauth-mweb/manifest.json` — config: start_url, url
- `https://chatgpt.com/auth/remote-control/start` — models: `Codex`, `codex.remote_control.enroll`, `Codex Browser`; config: continue_url

- **Agent handoff:** `agent_context.json` (121936 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1268` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `21` files (in chunks as `wc_*.js`)
- httpx live-200 verified: `572` URLs (`httpx.jsonl`)
- Subdomain brute/alterx new: brute=`1` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `708` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://chatgpt.com/api/identity/service/biometric-factors/FACE` |
| 405 | `https://chatgpt.com/api/identity/service/biometric-factors/VOICE` |
| 401 | `https://chatgpt.com/api/identity/service/biometric-factors` |
| 405 | `https://chatgpt.com/ces/v1/t` |
| 405 | `https://chatgpt.com/ces/v1/rgstr` |
| 405 | `https://chatgpt.com/realtime/cua` |
| 405 | `https://chatgpt.com/ces/statsc/flush` |
| 405 | `https://chatgpt.com/ces/v1/log_event` |
| 405 | `https://chatgpt.com/backend-anon/beacons/event` |
| 405 | `https://chatgpt.com/unauth-mweb/events/business` |
| 405 | `https://chatgpt.com/unauth-mweb/events/page-view` |
| 405 | `https://chatgpt.com/unauth-mweb/events/performance` |
| 405 | `https://chatgpt.com/unauth-mweb/events/statsc/flush` |
| 405 | `https://chatgpt.com/unauth-mweb/conversation/prepare` |
| 405 | `https://chatgpt.com/unauth-mweb/sentinel/chat-requirements/prepare` |
| 405 | `https://chatgpt.com/unauth-mweb/sentinel/chat-requirements/finalize` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.8 | chunks=7 rsc=0 |
| `stage1_cdp` | 0 | 10.9 | scripts=7 xhr_json=0 |
| `stage1_bruteforce` | 0 | 1.6 | new=1 |
| `stage1_alterx` | 0 | 0.4 | candidates=0 |
| `stage1_subdomains` | 0 | 15.2 | 69 found -> 60 live |
| `stage1_camoufox` | 0 | 9.7 | mode=camoufox scripts=179 xhr_json=5 |
| `stage1_katana` | 0 | 95.1 | degraded(rc=124 timeout): urls=1268 (std=10 headless=1258) chunks=736 |
| `stage2_ast` | 0 | 1.2 | parsed=513 routes=2 sdks=0 maps=0 |
| `stage2_ast` | 0 | 1.2 | parsed=513 routes=2 sdks=0 maps=0 |
| `stage2_webcrack` | 0 | 17.0 | outputs=21 |
| `stage2_ast` | 0 | 1.2 | parsed=534 routes=2 sdks=0 maps=0 |
| `stage2_trufflehog` | 0 | 2.4 | findings=0 |
| `stage2_chunks` | 0 | 38.4 | downloaded=691 public_maps=0 |
| `stage3_httpx` | 0 | 20.2 | candidates=800 live200=572 |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=1 found200=0 |
