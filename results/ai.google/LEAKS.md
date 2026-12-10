# AI Leak Hunt Report: `ai.google`

- **Target:** https://ai.google/build
- **Duration:** `2:53` (172.8s)
- **Chunks Analyzed:** 56 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 136.2 |
| Stage 2 (Chunks + AST) | 26.3 |
| Stage 3 (Active Prober) | 10.3 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `probe` | `https://ai.google/api/newsletter/double-opt-in/` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (1234 bytes) + `top_chunks/` (3 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1267` URLs (`katana_urls.txt`)
- httpx live-200 verified: `98` URLs (`httpx.jsonl`)
- Provenance/raw graph: `50` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.5 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 11.8 | scripts=1 xhr_json=1 |
| `stage1_bruteforce` | 0 | 7.6 | new=0 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 24.4 | degraded(rc=124 subfinder timeout): 2 found -> 2 live |
| `stage1_camoufox` | 0 | 12.5 | mode=camoufox scripts=1 xhr_json=2 |
| `stage1_katana` | 0 | 99.4 | degraded(rc=124 timeout): urls=1267 (std=174 headless=1093) chunks=96 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_gitleaks` | 0 | 0.8 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.2 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 26.3 | downloaded=56 public_maps=0 |
| `stage3_httpx` | 0 | 4.8 | candidates=180 live200=98 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=1 found200=0 |
