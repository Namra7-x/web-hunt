# AI Leak Hunt Report: `claude.com`

- **Target:** https://claude.com/
- **Duration:** `3:03` (183.0s)
- **Chunks Analyzed:** 100 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 96.2 |
| Stage 2 (Chunks + AST) | 16.6 |
| Stage 3 (Active Prober) | 70.0 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.claude.com/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://claude.com/api/country` |
| 200 | `probe` | `https://claude.com/manifest.json` |
| 200 | `probe` | `https://support.claude.com/manifest.webmanifest` |
| 200 | `probe` | `https://claude.com/docs/llms.txt` |
| 200 | `probe` | `https://privacy.claude.com/manifest.webmanifest` |
| 200 | `probe` | `https://claude.com/docs/mintlify-assets/_mintlify/favicons/claude-ai/zHw4o4W7dZma2XXV/_generated/favicon/browserconfig.xml` |
| 200 | `probe` | `https://claude.com/robots.txt` |
| 200 | `probe` | `https://claude.com/changelog/rss.xml` |
| 200 | `probe` | `https://claude.com/resources/articles/rss.xml` |
| 200 | `probe` | `https://claude.com/resources/webinars/rss.xml` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://claude.com/manifest.json` — config: start_url, url
- `https://support.claude.com/manifest.webmanifest` — config: start_url
- `https://privacy.claude.com/manifest.webmanifest` — config: start_url

- **Agent handoff:** `agent_context.json` (15424 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes

### Public Sourcemaps (`.js.map`)

- `https://claude.com/_next/static/chunks/a6dad97d9634a72d.js.map`

### Deep-Dig Tool Outputs

- Katana crawl candidates: `1075` URLs (`katana_urls.txt`)
- Sourcemap-unpacked original sources: `1` files (`sourcemaps_unpacked/`, copied into chunks for AST)
- SchemaFinder GraphQL operations in JS: `1` files (`graphql_ops.json`)
- httpx live-200 verified: `649` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `313` (`ferox_words.txt` mined+curated)
- Subdomain brute/alterx new: brute=`11` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `60` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://claude.com/api/queue` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.2 | chunks=25 rsc=0 |
| `stage1_cdp` | 0 | 12.9 | scripts=25 xhr_json=2 |
| `stage1_bruteforce` | 0 | 1.6 | new=11 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 18.3 | degraded(rc=124 subfinder timeout): 11 found -> 11 live |
| `stage1_katana` | 0 | 77.9 | degraded(rc=124 timeout): urls=1075 (std=779 headless=296) chunks=90 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_trufflehog` | 0 | 2.4 | findings=0 |
| `stage2_gitleaks` | 0 | 1.2 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 3.2 | files_with_ops=1 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 16.6 | downloaded=99 public_maps=1 |
| `stage3_httpx` | 0 | 27.4 | candidates=800 live200=649 |
| `stage3_nuclei` | 0 | 0.4 | targets=7 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 30.2 | targets=1 found200=313 |
