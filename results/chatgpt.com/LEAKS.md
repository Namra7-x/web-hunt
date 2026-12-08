# AI Leak Hunt Report: `chatgpt.com`

- **Target:** https://chatgpt.com/
- **Duration:** `0:35` (34.9s)
- **Chunks Analyzed:** 7 (`files_parsed=4`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 32.3 |
| Stage 2 (Chunks + AST) | 1.2 |
| Stage 3 (Active Prober) | 1.4 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

_No unauthenticated JSON/manifest feeds captured._

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 403 | `https://chatgpt.com/100chats` |
| 403 | `https://chatgpt.com/` |
| 403 | `https://chatgpt.com/ar/` |
| 403 | `https://chatgpt.com/100chats-project` |
| 403 | `https://chatgpt.com/api/share/og/` |
| 403 | `https://chatgpt.com/assets/favicon` |
| 403 | `https://chatgpt.com/ask/` |
| 403 | `https://chatgpt.com/codex` |
| 403 | `https://chatgpt.com/am/` |
| 403 | `https://chatgpt.com/bg-BG/` |
| 403 | `https://chatgpt.com/api/public_content/` |
| 403 | `https://chatgpt.com/auth/` |
| 403 | `https://chatgpt.com/bs-BA/` |
| 403 | `https://chatgpt.com/bn-BD/` |
| 403 | `https://chatgpt.com/auth/logout` |
| 403 | `https://chatgpt.com/apps` |
| 403 | `https://chatgpt.com/business-hub/` |
| 403 | `https://chatgpt.com/?ref=dotcom` |
| 403 | `https://chatgpt.com/contact-sales` |
| 403 | `https://chatgpt.com/ca-ES/` |
| 403 | `https://chatgpt.com/business-hub` |
| 403 | `https://chatgpt.com/cs-CZ/` |
| 403 | `https://chatgpt.com/features` |
| 403 | `https://chatgpt.com/da-DK/` |
| 403 | `https://chatgpt.com/college-students` |
| 403 | `https://chatgpt.com/business` |
| 403 | `https://chatgpt.com/fr-CA/` |
| 403 | `https://chatgpt.com/dots` |
| 403 | `https://chatgpt.com/et-EE/` |
| 403 | `https://chatgpt.com/download` |
| 403 | `https://chatgpt.com/es-419/` |
| 403 | `https://chatgpt.com/de-DE/` |
| 403 | `https://chatgpt.com/fr-FR/` |
| 403 | `https://chatgpt.com/futures` |
| 403 | `https://chatgpt.com/fa-IR/` |
| 403 | `https://chatgpt.com/get-dot$` |
| 403 | `https://chatgpt.com/g/` |
| 403 | `https://chatgpt.com/hr-HR/` |
| 403 | `https://chatgpt.com/es-ES/` |
| 403 | `https://chatgpt.com/el-GR/` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.6 | chunks=7 rsc=0 |
| `stage1_cdp` | 0 | 13.0 | scripts=7 xhr_json=0 |
| `stage1_subdomains` | 0 | 32.3 | 161 found -> 59 live |
| `stage2_ast` | 0 | 0.4 | parsed=4 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 1.2 | downloaded=7 public_maps=0 |
