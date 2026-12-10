# AI Leak Hunt Report: `flow.google.com`

- **Target:** https://flow.google.com/
- **Duration:** `2:14` (134.5s)
- **Chunks Analyzed:** 24 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 121.0 |
| Stage 2 (Chunks + AST) | 5.8 |
| Stage 3 (Active Prober) | 7.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `cdp_xhr` | `https://ogads-pa.clients6.google.com/$rpc/google.internal.onegoogle.asyncdata.v1.AsyncDataService/GetAsyncData` |
| 200 | `cdp_body` | `https://play.google.com/log?format=json&hasfast=true` |
| 200 | `probe` | `https://flow.google.com/_/AiSandboxAngularFrontend/manifest.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://flow.google.com/_/AiSandboxAngularFrontend/manifest.json` — config: start_url

- **Agent handoff:** `agent_context.json` (3165 bytes) + `top_chunks/` (13 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1159` URLs (`katana_urls.txt`)
- TruffleHog offline scan (15 findings, redacted; detectors: GoogleGeminiAPIKey)
- Gitleaks offline scan (15 findings, redacted; rules: gcp-api-key)
- httpx live-200 verified: `73` URLs (`httpx.jsonl`)
- Provenance/raw graph: `18` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.6 | chunks=1 rsc=0 |
| `stage1_bruteforce` | 0 | 4.9 | new=0 |
| `stage1_alterx` | 0 | 0.0 | alterx missing (optional) |
| `stage1_subdomains` | 0 | 10.7 | 0 found -> 0 live |
| `stage1_cdp` | 0 | 16.3 | scripts=1 xhr_json=3 |
| `stage1_camoufox` | 0 | 10.9 | mode=camoufox scripts=1 xhr_json=5 |
| `stage1_katana` | 0 | 93.8 | degraded(rc=124 timeout): urls=1159 (std=1096 headless=63) chunks=10 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.4 | findings=15 |
| `stage2_gitleaks` | 0 | 0.8 | findings=15 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.2 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 5.8 | downloaded=24 public_maps=0 |
| `stage3_httpx` | 0 | 3.2 | candidates=73 live200=73 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 2.8 | targets=1 found200=0 |
