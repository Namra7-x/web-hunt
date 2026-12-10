# AI Leak Hunt Report: `code.claude.com`

- **Target:** https://code.claude.com/
- **Duration:** `7:13` (432.9s)
- **Chunks Analyzed:** 274 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 174.2 |
| Stage 2 (Chunks + AST) | 25.5 |
| Stage 3 (Active Prober) | 232.2 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.claude.com/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://claude.com/api/country` |
| 200 | `probe` | `https://platform.claude.com/llms.txt` |
| 200 | `probe` | `https://platform.claude.com/api/hello` |
| 200 | `probe` | `https://code.claude.com/llms.txt` |
| 200 | `probe` | `https://platform.claude.com/manifest.json` |
| 200 | `probe` | `https://claude.com/manifest.json` |
| 200 | `probe` | `https://claude.com/docs/llms.txt` |
| 200 | `probe` | `https://support.claude.com/manifest.webmanifest` |
| 200 | `probe` | `https://platform.claude.com/manifest.json?v=80822addbc` |
| 200 | `probe` | `https://claude.com/docs/mintlify-assets/_mintlify/favicons/claude-ai/zHw4o4W7dZma2XXV/_generated/favicon/browserconfig.xml` |
| 200 | `probe` | `https://claude.com/robots.txt` |
| 200 | `probe` | `https://code.claude.com/robots.txt` |
| 200 | `probe` | `https://platform.claude.com/llms-full.txt` |
| 200 | `probe` | `https://claude.com/changelog/rss.xml` |
| 200 | `probe` | `https://platform.claude.com/robots.txt` |
| 200 | `probe` | `https://claude.com/resources/articles/rss.xml` |
| 200 | `probe` | `https://claude.com/resources/webinars/rss.xml` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://platform.claude.com/manifest.json` — config: start_url
- `https://claude.com/manifest.json` — config: start_url, url
- `https://support.claude.com/manifest.webmanifest` — config: start_url
- `https://platform.claude.com/manifest.json?v=80822addbc` — config: start_url

- **Agent handoff:** `agent_context.json` (24127 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes

### Public Sourcemaps (`.js.map`)

- `https://claude.com/_next/static/chunks/a6dad97d9634a72d.js.map`

### Deep-Dig Tool Outputs

- Katana crawl candidates: `1379` URLs (`katana_urls.txt`)
- Sourcemap-unpacked original sources: `1` files (`sourcemaps_unpacked/`, copied into chunks for AST)
- TruffleHog offline scan (3 findings, redacted; detectors: Privacy)
- SchemaFinder GraphQL operations in JS: `1` files (`graphql_ops.json`)
- httpx live-200 verified: `608` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `2252` (`ferox_words.txt` mined+curated)
- Provenance/raw graph: `175` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://claude.com/api/queue` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.0 | chunks=24 rsc=0 |
| `stage1_cdp` | 0 | 13.8 | scripts=48 xhr_json=2 |
| `stage1_bruteforce` | 0 | 6.9 | new=0 |
| `stage1_alterx` | 0 | 0.9 | candidates=0 |
| `stage1_subdomains` | 0 | 23.9 | 120 found -> 54 live |
| `stage1_katana` | 0 | 150.3 | degraded(rc=124 timeout): urls=1379 (std=972 headless=407) chunks=232 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_trufflehog` | 0 | 2.4 | findings=3 |
| `stage2_gitleaks` | 0 | 1.2 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 5.3 | files_with_ops=1 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 25.5 | downloaded=273 public_maps=1 |
| `stage3_httpx` | 0 | 42.6 | candidates=800 live200=608 |
| `stage3_nuclei` | 0 | 0.4 | targets=4 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 179.8 | degraded(rc=124/2): targets=3 found200=2252 |
