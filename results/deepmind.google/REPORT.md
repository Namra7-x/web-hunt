# AI Leak Hunt Report: `deepmind.google`

- **Target:** https://deepmind.google/models
- **Duration:** `3:03` (182.9s)
- **Chunks Analyzed:** 15 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 147.2 |
| Stage 2 (Chunks + AST) | 15.1 |
| Stage 3 (Active Prober) | 20.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://www.gstatic.com/glue/cookienotificationbar/config/2a.json?hl=en` |
| 200 | `probe` | `https://deepmind.google/api/newsletter/double-opt-in/` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (1159 bytes) + `top_chunks/` (2 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1833` URLs (`katana_urls.txt`)
- httpx live-200 verified: `443` URLs (`httpx.jsonl`)
- Provenance/raw graph: `8` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.5 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 13.8 | scripts=5 xhr_json=1 |
| `stage1_bruteforce` | 0 | 8.5 | new=0 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 15.9 | 11 found -> 2 live |
| `stage1_camoufox` | 0 | 10.9 | mode=camoufox scripts=5 xhr_json=2 |
| `stage1_katana` | 0 | 120.5 | degraded(rc=124 timeout): urls=1833 (std=823 headless=1010) chunks=23 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_gitleaks` | 0 | 0.8 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 0.8 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 15.1 | downloaded=15 public_maps=0 |
| `stage3_httpx` | 0 | 14.6 | candidates=485 live200=443 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=1 found200=0 |
