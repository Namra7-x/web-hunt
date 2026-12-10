# AI Leak Hunt Report: `status.aistudio.google.com`

- **Target:** https://status.aistudio.google.com/
- **Duration:** `2:20` (140.4s)
- **Chunks Analyzed:** 10 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 132.5 |
| Stage 2 (Chunks + AST) | 4.0 |
| Stage 3 (Active Prober) | 3.9 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `cdp_xhr` | `https://alkalimakersuite-pa.clients6.google.com/$rpc/google.internal.alkali.applications.makersuite.v1.MakerSuiteService/ListIncidentsHistory` |
| 200 | `cdp_body` | `https://play.google.com/log?format=json&hasfast=true&authuser=0` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://alkalimakersuite-pa.clients6.google.com/$rpc/google.internal.alkali.applications.makersuite.v1.MakerSuiteService/ListIncidentsHistory` — models: `Gemini-API-Issue-20250219`, `Gemini-2.0-Flash-Throttling-20241230`, `Gemini-2.0-Flash-Throttling-20250107`, `Gemini-2.0-Flash-Throttling-20250114`, `Gemini-2.0-Flash-1.5-Pro-Throttling-20250128`, `Gemini-1.5-Pro-Throttling-20250126`, `Gemini-1.5-Pro-Flash-Throttling-20250205`, `Gemini-1.5-Pro-Throttling-20250219`, `Gemini-2.5-Pro-Unavailability-20250414`, `Gemini-2.5-Pro-Unavailability-20250415`, `Gemini-2.5-extra-text-returned-20250506`, `Gemini-API-DR-20260204`

- **Agent handoff:** `agent_context.json` (22625 bytes) + `top_chunks/` (3 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1514` URLs (`katana_urls.txt`)
- TruffleHog offline scan (5 findings, redacted; detectors: GoogleGeminiAPIKey)
- Gitleaks offline scan (5 findings, redacted; rules: gcp-api-key)
- Provenance/raw graph: `7` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.9 | chunks=1 rsc=0 |
| `stage1_bruteforce` | 0 | 2.0 | new=0 |
| `stage1_alterx` | 0 | 0.0 | alterx missing (optional) |
| `stage1_subdomains` | 0 | 7.7 | 0 found -> 0 live |
| `stage1_cdp` | 0 | 12.0 | scripts=1 xhr_json=3 |
| `stage1_camoufox` | 0 | 9.2 | mode=camoufox scripts=1 xhr_json=5 |
| `stage1_katana` | 0 | 111.2 | degraded(rc=124 timeout): urls=1514 (std=1145 headless=369) chunks=1 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=5 |
| `stage2_gitleaks` | 0 | 0.4 | findings=5 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 0.8 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 4.0 | downloaded=10 public_maps=0 |
| `stage3_httpx` | 0 | 1.2 | candidates=2 live200=0 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 1.2 | targets=1 found200=0 |
