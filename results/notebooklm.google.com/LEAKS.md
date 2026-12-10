# AI Leak Hunt Report: `notebooklm.google.com`

- **Target:** https://notebooklm.google.com/
- **Duration:** `3:06` (186.4s)
- **Chunks Analyzed:** 13 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 176.6 |
| Stage 2 (Chunks + AST) | 4.4 |
| Stage 3 (Active Prober) | 5.4 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (1046 bytes) + `top_chunks/` (5 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1415` URLs (`katana_urls.txt`)
- TruffleHog offline scan (12 findings, redacted; detectors: GoogleGeminiAPIKey)
- Gitleaks offline scan (14 findings, redacted; rules: gcp-api-key, generic-api-key)
- Provenance/raw graph: `4` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 2.2 | chunks=1 rsc=0 |
| `stage1_cdp` | 0 | 11.7 | scripts=1 xhr_json=1 |
| `stage1_bruteforce` | 0 | 7.6 | new=0 |
| `stage1_alterx` | 0 | 0.0 | alterx missing (optional) |
| `stage1_subdomains` | 0 | 13.7 | 0 found -> 0 live |
| `stage1_camoufox` | 0 | 12.5 | mode=camoufox scripts=1 xhr_json=2 |
| `stage1_katana` | 0 | 150.4 | degraded(rc=124 timeout): urls=1415 (std=1035 headless=380) chunks=1 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=12 |
| `stage2_gitleaks` | 0 | 0.4 | findings=14 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 0.8 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 4.4 | downloaded=13 public_maps=0 |
| `stage3_httpx` | 0 | 1.6 | candidates=2 live200=0 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 1.2 | targets=1 found200=0 |
