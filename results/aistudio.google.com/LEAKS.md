# AI Leak Hunt Report: `aistudio.google.com`

- **Target:** https://aistudio.google.com/
- **Duration:** `3:12` (192.0s)
- **Chunks Analyzed:** 16 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 178.7 |
| Stage 2 (Chunks + AST) | 5.8 |
| Stage 3 (Active Prober) | 7.5 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `probe` | `https://aistudio.google.com/_/MakerSuite/manifest.json` |
| 200 | `probe` | `https://aistudio.google.com/sitemap/index.xml` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://aistudio.google.com/_/MakerSuite/manifest.json` — config: start_url

- **Agent handoff:** `agent_context.json` (3126 bytes) + `top_chunks/` (2 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1165` URLs (`katana_urls.txt`)
- TruffleHog offline scan (4 findings, redacted; detectors: GoogleGeminiAPIKey)
- Gitleaks offline scan (3 findings, redacted; rules: gcp-api-key)
- httpx live-200 verified: `6` URLs (`httpx.jsonl`)
- Subdomain brute/alterx new: brute=`1` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `7` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://aistudio.google.com/_/MakerSuite/cspreport/allowlist` |
| 405 | `https://aistudio.google.com/ambientdata` |
| 405 | `https://aistudio.google.com/_/MakerSuite/cspreport/fine-allowlist` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.1 | chunks=1 rsc=0 |
| `stage1_bruteforce` | 0 | 1.6 | new=1 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_cdp` | 0 | 16.2 | scripts=1 xhr_json=1 |
| `stage1_subdomains` | 0 | 16.6 | 3 found -> 3 live |
| `stage1_camoufox` | 0 | 11.7 | mode=camoufox scripts=1 xhr_json=2 |
| `stage1_katana` | 0 | 150.4 | degraded(rc=124 timeout): urls=1165 (std=1070 headless=95) chunks=2 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.4 | findings=4 |
| `stage2_gitleaks` | 0 | 0.8 | findings=3 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.2 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 5.8 | downloaded=16 public_maps=0 |
| `stage3_httpx` | 0 | 2.8 | candidates=272 live200=6 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=1 found200=0 |
