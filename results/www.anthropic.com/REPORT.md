# AI Leak Hunt Report: `www.anthropic.com`

- **Target:** https://www.anthropic.com/
- **Duration:** `3:31` (210.8s)
- **Chunks Analyzed:** 108 (`files_parsed=99`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 127.6 |
| Stage 2 (Chunks + AST) | 60.1 |
| Stage 3 (Active Prober) | 22.8 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.anthropic.com/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://www.anthropic.com/api/country` |
| 200 | `probe` | `https://cdn.sanity.io/` |
| 200 | `probe` | `https://www.anthropic.com/api/feed/q4` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://www.anthropic.com/api/feed/q4` — models: `41616044-a355-43df-9795-157a49022593`, `bd7e485c-6e8a-47c3-91b4-722a089a344c`, `0c98d5f1-9776-47c3-ae13-49c06cf21cce`, `91aeb467-00d1-44c4-b6d9-27a22689d00d`, `ee5ea640-7143-44e2-9d7a-f989b8f749c8`, `295109f9-86a9-4ad5-94c6-c81de870ef02`, `6ead0ead-f367-442d-9910-d50573afaa43`, `e4b1af6a-a890-4f11-9859-8a5d0b83ae81`; config: version, home_page_url, feed_url, next_url, url

- **Agent handoff:** `agent_context.json` (16946 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `588` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `22` files (in chunks as `wc_*.js`)
- httpx live-200 verified: `59` URLs (`httpx.jsonl`)
- Provenance/raw graph: `74` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 403 | `https://investor.anthropic.com/%5C` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.1 | chunks=37 rsc=0 |
| `stage1_cdp` | 0 | 11.7 | scripts=40 xhr_json=2 |
| `stage1_bruteforce` | 0 | 1.6 | new=0 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 15.8 | 261 found -> 92 live |
| `stage1_katana` | 0 | 111.8 | degraded(rc=124 timeout): urls=588 (std=233 headless=355) chunks=274 |
| `stage2_ast` | 0 | 0.8 | parsed=82 routes=3 sdks=0 maps=0 |
| `stage2_webcrack` | 0 | 13.9 | outputs=22 |
| `stage2_ast` | 0 | 0.8 | parsed=99 routes=3 sdks=0 maps=0 |
| `stage2_trufflehog` | 0 | 2.0 | findings=0 |
| `stage2_chunks` | 0 | 60.1 | downloaded=86 public_maps=0 |
| `stage3_httpx` | 0 | 6.4 | candidates=769 live200=59 |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=1 found200=0 |
