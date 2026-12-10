# AI Leak Hunt Report: `cloud.google.com`

- **Target:** https://cloud.google.com/
- **Duration:** `4:26` (266.4s)
- **Chunks Analyzed:** 23 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 179.8 |
| Stage 2 (Chunks + AST) | 6.0 |
| Stage 3 (Active Prober) | 80.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `cdp_xhr` | `https://feedback-pa.clients6.google.com/v1/survey/startup_config?key=AIzaSyCB6OnnfuitFnaYWu4BvtGKaoLFk4cm-GE` |
| 200 | `cdp_xhr` | `https://feedback-pa.clients6.google.com/v1/survey/trigger/trigger_anonymous?key=AIzaSyD3LJeW4Q6gtdgJlyeFZUp-GhpIoc6EUeg` |
| 200 | `cdp_body` | `https://www.google.com/log?format=json&hasfast=true&authuser=0` |
| 200 | `cdp_body` | `https://cloud.google.com/log?format=json&hasfast=true&authuser=0` |
| 200 | `probe` | `https://docs.cloud.google.com/_pwa/clouddocs/manifest.json` |
| 200 | `probe` | `https://cloud.google.com/robots.txt` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://docs.cloud.google.com/_pwa/clouddocs/manifest.json` — config: start_url

- **Agent handoff:** `agent_context.json` (5582 bytes) + `top_chunks/` (7 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `3213` URLs (`katana_urls.txt`)
- TruffleHog offline scan (6 findings, redacted; detectors: GoogleGeminiAPIKey)
- Gitleaks offline scan (3 findings, redacted; rules: gcp-api-key)
- httpx live-200 verified: `622` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `73` (`ferox_words.txt` mined+curated)
- Subdomain brute/alterx new: brute=`8` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `41` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.2 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 16.7 | scripts=0 xhr_json=5 |
| `stage1_bruteforce` | 0 | 1.7 | new=8 |
| `stage1_alterx` | 0 | 1.0 | candidates=0 |
| `stage1_subdomains` | 0 | 18.6 | degraded(rc=124 subfinder timeout): 8 found -> 8 live |
| `stage1_camoufox` | 0 | 10.5 | mode=camoufox scripts=0 xhr_json=8 |
| `stage1_katana` | 0 | 150.7 | degraded(rc=124 timeout): urls=3213 (std=1701 headless=1512) chunks=4 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=6 |
| `stage2_gitleaks` | 0 | 0.8 | findings=3 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.2 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 6.0 | downloaded=23 public_maps=0 |
| `stage3_httpx` | 0 | 60.2 | degraded(rc=124 timeout): candidates=800 live200=622 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 4.9 | targets=2 found200=73 |
