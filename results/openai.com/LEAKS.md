# AI Leak Hunt Report: `openai.com`

- **Target:** https://openai.com/
- **Duration:** `0:53` (53.2s)
- **Chunks Analyzed:** 132 (`files_parsed=107`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 26.0 |
| Stage 2 (Chunks + AST) | 22.1 |
| Stage 3 (Active Prober) | 4.1 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.openai.com/api/v2/components.json` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/ces/v1/projects/oai/settings` |
| 200 | `camoufox_xhr` | `https://openai.com/backend/gate/3914628198/` |
| 200 | `camoufox_xhr` | `https://openai.com/backend/gate/3157804138/` |
| 200 | `camoufox_xhr` | `https://openai.com/backend/gate/3510127618/` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/ces/v1/p` |
| 200 | `camoufox_xhr` | `https://chatgpt.com/ces/v1/t` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://status.openai.com/api/v2/components.json` — models: `Codex API`, `Codex Web`, `Codex in ChatGPT Desktop`
- `https://chatgpt.com/ces/v1/projects/oai/settings` — config: apiHost

- **Agent handoff:** `agent_context.json` (21538 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://openai.com/backend/gate/3510127618/` |
| 405 | `https://openai.com/backend/gate/3914628198/` |
| 405 | `https://openai.com/backend/gate/3157804138/` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.1 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 10.9 | scripts=0 xhr_json=1 |
| `stage1_subdomains` | 124 | 15.5 | 0 found -> 0 live |
| `stage1_camoufox` | 0 | 10.5 | mode=camoufox scripts=118 xhr_json=7 |
| `stage2_ast` | 0 | 2.0 | parsed=107 routes=13 sdks=1 maps=0 |
| `stage2_ast` | 0 | 2.0 | parsed=107 routes=13 sdks=1 maps=0 |
| `stage2_chunks` | 0 | 22.1 | downloaded=132 public_maps=0 |
