# AI Leak Hunt Report: `workspace.google.com`

- **Target:** https://workspace.google.com/
- **Duration:** `5:31` (330.9s)
- **Chunks Analyzed:** 122 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 167.5 |
| Stage 2 (Chunks + AST) | 11.0 |
| Stage 3 (Active Prober) | 152.3 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `cdp_xhr` | `https://ces.googleapis.com/v1beta/projects/901965571044/locations/us/apps/7245dd61-32a7-43eb-8d0e-10ad0a2d3ce0/sessions/dfMessenger-efb96870-21f5-4044-90fa-3f7a43892938:generateChatToken` |
| 200 | `cdp_body` | `https://play.google.com/log?format=json&hasfast=true&authuser=0` |
| 200 | `cdp_body` | `https://play.google.com/log?format=json&hasfast=true` |
| 200 | `probe` | `https://workspace.google.com/robots.txt` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (5039 bytes) + `top_chunks/` (8 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1875` URLs (`katana_urls.txt`)
- httpx live-200 verified: `527` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `207` (`ferox_words.txt` mined+curated)
- Subdomain brute/alterx new: brute=`1` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `105` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.5 | chunks=72 rsc=0 |
| `stage1_bruteforce` | 0 | 6.5 | new=1 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_cdp` | 0 | 14.6 | scripts=74 xhr_json=4 |
| `stage1_subdomains` | 0 | 17.0 | 8 found -> 8 live |
| `stage1_katana` | 0 | 150.4 | degraded(rc=124 timeout): urls=1875 (std=903 headless=972) chunks=149 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_gitleaks` | 0 | 0.8 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 2.0 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 11.0 | downloaded=122 public_maps=0 |
| `stage3_httpx` | 0 | 31.7 | candidates=800 live200=527 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 114.6 | targets=1 found200=207 |
