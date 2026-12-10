# AI Leak Hunt Report: `enterprise.gemini.google.com`

- **Target:** https://enterprise.gemini.google.com/
- **Duration:** `2:38` (157.6s)
- **Chunks Analyzed:** 37 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 137.0 |
| Stage 2 (Chunks + AST) | 4.3 |
| Stage 3 (Active Prober) | 16.2 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

_No unauthenticated JSON/manifest feeds captured._

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (880 bytes) + `top_chunks/` (6 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1207` URLs (`katana_urls.txt`)
- TruffleHog offline scan (4 findings, redacted; detectors: GoogleGeminiAPIKey)
- Gitleaks offline scan (2 findings, redacted; rules: gcp-api-key)
- Provenance/raw graph: `3` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.0 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 13.4 | scripts=0 xhr_json=0 |
| `stage1_bruteforce` | 0 | 1.2 | new=0 |
| `stage1_alterx` | 0 | 0.0 | alterx missing (optional) |
| `stage1_subdomains` | 0 | 16.3 | degraded(rc=124 subfinder timeout): 0 found -> 0 live |
| `stage1_camoufox` | 0 | 12.9 | mode=camoufox scripts=0 xhr_json=0 |
| `stage1_katana` | 0 | 107.9 | degraded(rc=124 timeout): urls=1207 (std=881 headless=326) chunks=0 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=4 |
| `stage2_gitleaks` | 0 | 0.8 | findings=2 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 0.8 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 4.3 | downloaded=37 public_maps=0 |
| `stage3_httpx` | 0 | 2.4 | candidates=136 live200=0 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 8.8 | targets=1 found200=0 |
