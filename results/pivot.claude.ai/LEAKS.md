# AI Leak Hunt Report: `pivot.claude.ai`

- **Target:** https://pivot.claude.ai/
- **Duration:** `1:42` (102.3s)
- **Chunks Analyzed:** 75 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 80.3 |
| Stage 2 (Chunks + AST) | 12.6 |
| Stage 3 (Active Prober) | 9.3 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.claude.ai/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://pivot.claude.ai/api/version?t=1796913371210` |
| 200 | `probe` | `https://pivot.claude.ai/health` |
| 200 | `probe` | `https://pivot.claude.ai/robots.txt` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (5783 bytes) + `top_chunks/` (4 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `89` URLs (`katana_urls.txt`)
- httpx live-200 verified: `76` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `19` (`ferox_words.txt` mined+curated)
- Provenance/raw graph: `77` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 403 | `https://claude.ai/` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.8 | chunks=2 rsc=0 |
| `stage1_bruteforce` | 0 | 5.7 | new=0 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_cdp` | 0 | 13.0 | scripts=2 xhr_json=3 |
| `stage1_subdomains` | 0 | 18.7 | 78 found -> 15 live |
| `stage1_camoufox` | 0 | 12.9 | mode=camoufox scripts=2 xhr_json=3 |
| `stage1_katana` | 0 | 48.8 | urls=89 (std=83 headless=6) chunks=74 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_gitleaks` | 0 | 0.8 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.6 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 12.6 | downloaded=75 public_maps=0 |
| `stage3_httpx` | 0 | 4.8 | candidates=81 live200=76 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 2.4 | targets=1 found200=19 |
