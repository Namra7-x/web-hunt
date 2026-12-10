# AI Leak Hunt Report: `labs.google`

- **Target:** https://labs.google/fx/tools/flow
- **Duration:** `1:14` (73.8s)
- **Chunks Analyzed:** 92 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 53.3 |
| Stage 2 (Chunks + AST) | 14.3 |
| Stage 3 (Active Prober) | 6.0 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `cdp_xhr` | `https://ogads-pa.clients6.google.com/$rpc/google.internal.onegoogle.asyncdata.v1.AsyncDataService/GetAsyncData` |
| 200 | `cdp_body` | `https://play.google.com/log?format=json&hasfast=true` |
| 200 | `probe` | `https://labs.google/assets/lottie/playground/playground-hero.json` |
| 200 | `probe` | `https://labs.google/fx/projectgenie/icons/favicon/manifest.webmanifest` |
| 200 | `probe` | `https://labs.google/fx/icons/favicon/manifest.webmanifest` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (84393 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `671` URLs (`katana_urls.txt`)
- TruffleHog offline scan (6 findings, redacted; detectors: GoogleGeminiAPIKey)
- Gitleaks offline scan (10 findings, redacted; rules: gcp-api-key, generic-api-key)
- httpx live-200 verified: `105` URLs (`httpx.jsonl`)
- Provenance/raw graph: `88` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.8 | chunks=1 rsc=0 |
| `stage1_bruteforce` | 0 | 2.2 | new=0 |
| `stage1_alterx` | 0 | 1.0 | candidates=0 |
| `stage1_subdomains` | 0 | 16.3 | 9 found -> 1 live |
| `stage1_cdp` | 0 | 17.0 | scripts=1 xhr_json=3 |
| `stage1_camoufox` | 0 | 9.7 | mode=camoufox scripts=1 xhr_json=5 |
| `stage1_katana` | 0 | 26.6 | urls=671 (std=671 headless=0) chunks=85 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=6 |
| `stage2_gitleaks` | 0 | 0.8 | findings=10 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 2.0 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 14.3 | downloaded=92 public_maps=0 |
| `stage3_httpx` | 0 | 3.2 | candidates=145 live200=105 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=1 found200=0 |
