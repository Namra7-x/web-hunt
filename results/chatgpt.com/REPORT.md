# AI Leak Hunt Report: `chatgpt.com`

- **Target:** https://chatgpt.com/
- **Duration:** `0:59` (59.3s)
- **Chunks Analyzed:** 235 (`files_parsed=184`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 36.8 |
| Stage 2 (Chunks + AST) | 17.5 |
| Stage 3 (Active Prober) | 4.8 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `camoufox_xhr` | `https://chatgpt.com/unauth-mweb/sentinel/chat-requirements/prepare` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/unauth-mweb/conversation/prepare` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/api/auth/account-picker` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/backend-anon/beacons/home?product=chatgpt` |
| 200 | `probe` | `https://chatgpt.com/marketing-sitemap.xml` |
| 200 | `probe` | `https://chatgpt.com/writing-tools-sitemap.xml` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://chatgpt.com/unauth-mweb/conversation/prepare` — config: prepare_cadence_enabled

- **Agent handoff:** `agent_context.json` (104936 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://chatgpt.com/unauth-mweb/sentinel/chat-requirements/prepare` |
| 405 | `https://chatgpt.com/unauth-mweb/conversation/prepare` |
| 405 | `https://chatgpt.com/unauth-mweb/events/statsc/flush` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 2.0 | chunks=7 rsc=0 |
| `stage1_cdp` | 0 | 10.9 | scripts=7 xhr_json=0 |
| `stage1_subdomains` | 124 | 27.1 | 65 found -> 57 live |
| `stage1_camoufox` | 0 | 9.7 | mode=camoufox scripts=176 xhr_json=4 |
| `stage2_ast` | 0 | 0.8 | parsed=162 routes=2 sdks=0 maps=0 |
| `stage2_ast` | 0 | 0.8 | parsed=184 routes=2 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 17.5 | downloaded=235 public_maps=0 |
