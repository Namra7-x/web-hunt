# AI Leak Hunt Report: `colab.research.google.com`

- **Target:** https://colab.research.google.com/
- **Duration:** `2:29` (149.0s)
- **Chunks Analyzed:** 14 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 139.7 |
| Stage 2 (Chunks + AST) | 4.6 |
| Stage 3 (Active Prober) | 4.6 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://ogads-pa.clients6.google.com/$rpc/google.internal.onegoogle.asyncdata.v1.AsyncDataService/GetAsyncData` |
| 200 | `cdp_body` | `https://play.google.com/log?format=json&hasfast=true` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (1625 bytes) + `top_chunks/` (3 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `901` URLs (`katana_urls.txt`)
- httpx live-200 verified: `1` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `3` (`ferox_words.txt` mined+curated)
- Provenance/raw graph: `6` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 403 | `https://colab.research.google.com/gci_91f30755d6a6b787dcc2a4062e6e9824.js` |
| 403 | `https://colab.research.google.com/widget/app/so` |
| 403 | `https://colab.research.google.com/Edg/` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.7 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 13.4 | scripts=0 xhr_json=2 |
| `stage1_bruteforce` | 0 | 1.6 | new=0 |
| `stage1_alterx` | 0 | 0.0 | alterx missing (optional) |
| `stage1_subdomains` | 0 | 13.9 | 0 found -> 0 live |
| `stage1_camoufox` | 0 | 11.3 | mode=camoufox scripts=0 xhr_json=3 |
| `stage1_katana` | 0 | 114.5 | degraded(rc=124 timeout): urls=901 (std=821 headless=80) chunks=1 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_gitleaks` | 0 | 0.8 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.2 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 4.6 | downloaded=14 public_maps=0 |
| `stage3_httpx` | 0 | 1.6 | candidates=6 live200=1 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 1.6 | targets=1 found200=3 |
