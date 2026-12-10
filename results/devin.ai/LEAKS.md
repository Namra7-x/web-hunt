# AI Leak Hunt Report: `devin.ai`

- **Target:** https://devin.ai/
- **Duration:** `4:39` (278.8s)
- **Chunks Analyzed:** 185 (`files_parsed=121`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 168.3 |
| Stage 2 (Chunks + AST) | 73.5 |
| Stage 3 (Active Prober) | 34.8 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.devin.ai/api/v2/components.json` |
| 401 | `cdp_body` | `https://api.unifyintent.com/analytics/v1/page` |
| 200 | `probe` | `https://app.devin.ai/assets/manifest.json` |
| 200 | `probe` | `https://devin.ai/data/frontier-code-1.1/current-models.json` |
| 200 | `probe` | `https://devin.ai/rss.xml` |
| 200 | `probe` | `https://devin.ai/data/frontier-code-2.0/data.json` |
| 200 | `probe` | `https://devin.ai/data/frontier-code-2.0/fable-5.2-launch.json` |
| 200 | `probe` | `https://devin.ai/data/frontier-code-2.0/gemini-4-neon-launch.json` |
| 200 | `probe` | `https://devin.ai/data/frontier-code-2.0/gemini-4-carbon-launch.json` |
| 200 | `probe` | `https://devin.ai/data/frontier-code-2.0/gemini-4-hydrogen-launch.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://app.devin.ai/assets/manifest.json` — config: start_url
- `https://devin.ai/data/frontier-code-1.1/current-models.json` — models: `claude-code`, `codex`, `GPT-6 Astra`, `GPT-6.1 Sol`; pricing/tier: `cost=1.3284`, `flagged_rate=0.002`, `cost=0.6297`, `flagged_rate=0`, `cost=0.256`, `cost=0.13`, `cost=0.0596`, `cost=20.7818`, `flagged_rate=0.0465`, `cost=1.5881`
- `https://devin.ai/data/frontier-code-2.0/data.json` — models: `claude-code`, `codex`, `DeepSeek V4.1 Flash 1017`, `GPT-5.5`, `GPT-5.6 Sol`, `GPT-6 Astra`, `GPT-6 Luna`, `GPT-6 Sol`, `GPT-6.1 Sol`, `GPT-6.2 Astra`, `GPT-6.2 Sol`, `Mistral Large 4`; pricing/tier: `cost=3.5209`, `cost=1.3592`, `cost=19.941`, `cost=3.315`, `cost=1.066`, `cost=0.482`, `cost=0.369`, `cost=12.821`, `cost=5.184`, `cost=2.423`
- `https://devin.ai/data/frontier-code-2.0/fable-5.2-launch.json` — models: `claude-code`, `codex`, `GPT-6.1 Sol`, `GPT-6 Astra`; pricing/tier: `cost=55.868`, `cost=17.734`, `cost=8.402`, `cost=3.103`, `cost=2.623`, `cost=12.821`, `cost=5.184`, `cost=2.423`, `cost=1.699`, `cost=0.746`
- `https://devin.ai/data/frontier-code-2.0/gemini-4-neon-launch.json` — models: `claude-code`, `codex`, `GPT-6.2 Sol`, `GPT-6.2 Astra`; pricing/tier: `cost=55.868`, `cost=17.734`, `cost=8.402`, `cost=3.103`, `cost=2.623`, `cost=12.821`, `cost=5.184`, `cost=2.423`, `cost=1.699`, `cost=0.746`
- `https://devin.ai/data/frontier-code-2.0/gemini-4-carbon-launch.json` — models: `claude-code`, `codex`, `GPT-6.1 Sol`, `GPT-6 Astra`; pricing/tier: `cost=55.868`, `cost=17.734`, `cost=8.402`, `cost=3.103`, `cost=2.623`, `cost=12.821`, `cost=5.184`, `cost=2.423`, `cost=1.699`, `cost=0.746`
- `https://devin.ai/data/frontier-code-2.0/gemini-4-hydrogen-launch.json` — models: `claude-code`, `codex`, `GPT-6.1 Sol`, `GPT-6 Astra`; pricing/tier: `cost=55.868`, `cost=17.734`, `cost=8.402`, `cost=3.103`, `cost=2.623`, `cost=12.821`, `cost=5.184`, `cost=2.423`, `cost=1.699`, `cost=0.746`

- **Agent handoff:** `agent_context.json` (87461 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `2079` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `19` files (in chunks as `wc_*.js`)
- TruffleHog offline scan (3 findings, redacted; detectors: HubSpotApiKey)
- httpx live-200 verified: `580` URLs (`httpx.jsonl`)
- Subdomain brute/alterx new: brute=`10` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `214` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://app.devin.ai/api/analytics/ingest` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.5 | chunks=13 rsc=0 |
| `stage1_cdp` | 0 | 14.1 | scripts=56 xhr_json=2 |
| `stage1_bruteforce` | 0 | 1.6 | new=10 |
| `stage1_alterx` | 0 | 0.4 | candidates=0 |
| `stage1_subdomains` | 0 | 17.9 | degraded(rc=124 subfinder timeout): 10 found -> 10 live |
| `stage1_katana` | 0 | 150.4 | degraded(rc=124 timeout): urls=2079 (std=476 headless=1603) chunks=286 |
| `stage2_ast` | 0 | 2.4 | parsed=113 routes=7 sdks=0 maps=0 |
| `stage2_webcrack` | 0 | 26.9 | outputs=19 |
| `stage2_ast` | 0 | 2.8 | parsed=121 routes=7 sdks=0 maps=0 |
| `stage2_trufflehog` | 0 | 2.4 | findings=3 |
| `stage2_chunks` | 0 | 73.5 | downloaded=166 public_maps=0 |
| `stage3_httpx` | 0 | 21.9 | candidates=800 live200=580 |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=2 found200=0 |
