# AI Leak Hunt Report: `devin.ai`

- **Target:** https://devin.ai/
- **Duration:** `2:50` (170.4s)
- **Chunks Analyzed:** 185 (`files_parsed=95`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 115.8 |
| Stage 2 (Chunks + AST) | 39.4 |
| Stage 3 (Active Prober) | 14.6 |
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
| 200 | `probe` | `https://docs.devin.ai/.well-known/agent-card.json` |
| 200 | `probe` | `https://docs.devin.ai/.well-known/mcp/server-card.json` |
| 200 | `probe` | `https://docs.devin.ai/.well-known/agent-skills/index.json` |
| 200 | `probe` | `https://devin.ai/data/frontier-code-2.0/fable-5.2-launch.json` |
| 200 | `probe` | `https://devin.ai/data/frontier-code-2.0/gemini-4-neon-launch.json` |
| 200 | `probe` | `https://devin.ai/data/frontier-code-2.0/gemini-4-carbon-launch.json` |
| 200 | `probe` | `https://devin.ai/data/frontier-code-2.0/gemini-4-hydrogen-launch.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://app.devin.ai/assets/manifest.json` — config: start_url
- `https://devin.ai/data/frontier-code-1.1/current-models.json` — models: `claude-code`, `codex`, `GPT-6 Astra`, `GPT-6.1 Sol`; pricing/tier: `cost=1.3284`, `flagged_rate=0.002`, `cost=0.6297`, `flagged_rate=0`, `cost=0.256`, `cost=0.13`, `cost=0.0596`, `cost=20.7818`, `flagged_rate=0.0465`, `cost=1.5881`
- `https://devin.ai/data/frontier-code-2.0/data.json` — models: `claude-code`, `codex`, `DeepSeek V4.1 Flash 1017`, `GPT-5.5`, `GPT-5.6 Sol`, `GPT-6 Astra`, `GPT-6 Luna`, `GPT-6 Sol`, `GPT-6.1 Sol`, `GPT-6.2 Astra`, `GPT-6.2 Sol`, `Mistral Large 4`; pricing/tier: `cost=3.5209`, `cost=1.3592`, `cost=19.941`, `cost=3.315`, `cost=1.066`, `cost=0.482`, `cost=0.369`, `cost=12.821`, `cost=5.184`, `cost=2.423`
- `https://docs.devin.ai/.well-known/agent-card.json` — config: url, version, protocolVersion, provider, documentationUrl
- `https://docs.devin.ai/.well-known/mcp/server-card.json` — config: version, url
- `https://docs.devin.ai/.well-known/agent-skills/index.json` — config: url
- `https://devin.ai/data/frontier-code-2.0/fable-5.2-launch.json` — models: `claude-code`, `codex`, `GPT-6.1 Sol`, `GPT-6 Astra`; pricing/tier: `cost=55.868`, `cost=17.734`, `cost=8.402`, `cost=3.103`, `cost=2.623`, `cost=12.821`, `cost=5.184`, `cost=2.423`, `cost=1.699`, `cost=0.746`
- `https://devin.ai/data/frontier-code-2.0/gemini-4-neon-launch.json` — models: `claude-code`, `codex`, `GPT-6.2 Sol`, `GPT-6.2 Astra`; pricing/tier: `cost=55.868`, `cost=17.734`, `cost=8.402`, `cost=3.103`, `cost=2.623`, `cost=12.821`, `cost=5.184`, `cost=2.423`, `cost=1.699`, `cost=0.746`
- `https://devin.ai/data/frontier-code-2.0/gemini-4-carbon-launch.json` — models: `claude-code`, `codex`, `GPT-6.1 Sol`, `GPT-6 Astra`; pricing/tier: `cost=55.868`, `cost=17.734`, `cost=8.402`, `cost=3.103`, `cost=2.623`, `cost=12.821`, `cost=5.184`, `cost=2.423`, `cost=1.699`, `cost=0.746`
- `https://devin.ai/data/frontier-code-2.0/gemini-4-hydrogen-launch.json` — models: `claude-code`, `codex`, `GPT-6.1 Sol`, `GPT-6 Astra`; pricing/tier: `cost=55.868`, `cost=17.734`, `cost=8.402`, `cost=3.103`, `cost=2.623`, `cost=12.821`, `cost=5.184`, `cost=2.423`, `cost=1.699`, `cost=0.746`

- **Agent handoff:** `agent_context.json` (83184 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `2064` URLs (`katana_urls.txt`)
- webcrack unpacked/deobfuscated outputs: `16` files (in chunks as `wc_*.js`)
- TruffleHog offline scan (1 findings, redacted; detectors: HubSpotApiKey)
- Provenance/raw graph: `210` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://app.devin.ai/api/analytics/ingest` |
| 403 | `https://app.devin.ai/assets/g` |
| 403 | `https://app.devin.ai/assets/i` |
| 403 | `https://app.devin.ai/assets/$%7Be%7D` |
| 403 | `https://app.devin.ai/assets/%60+e+%60` |
| 403 | `https://app.devin.ai/assets/-e/this.pl` |
| 403 | `https://app.devin.ai/assets/assets/lib-initial-85sQOzsr.js` |
| 403 | `https://app.devin.ai/assets/assets/lib-initial-BPex_zub.js` |
| 403 | `https://app.devin.ai/assets/assets/app-initial-7QH58d7Y.js` |
| 403 | `https://app.devin.ai/assets/assets/lib-initial-B_ZQTxHJ.js` |
| 403 | `https://app.devin.ai/assets/assets/lib-initial-CmBoJnPr.js` |
| 403 | `https://app.devin.ai/assets/assets/lib-initial-CVdbaFvc.js` |
| 403 | `https://app.devin.ai/assets/assets/lib-initial-CPM-_h0y.js` |
| 403 | `https://app.devin.ai/assets/assets/lib-initial-CjAYTonI.js` |
| 403 | `https://app.devin.ai/assets/assets/lib-initial-DoPmCjMl.js` |
| 403 | `https://app.devin.ai/assets/assets/lib-initial-itwPt6D8.js` |
| 403 | `https://app.devin.ai/assets/assets/lib-initial-vSW5hyYK.js` |
| 403 | `https://app.devin.ai/assets/assets/rolldown-runtime-C0FnF6B9.js` |
| 403 | `https://app.devin.ai/assets/assets/DesktopHandler-CuMJcOud-BIOLEVxx.js` |
| 403 | `https://app.devin.ai/assets/assets/BaseForesightModule-Bmfn8kzE-Rddaai3D.js` |
| 403 | `https://app.devin.ai/assets/assets/TouchDeviceHandler-BOjTn6rF-Bg3YkmYu.js` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 2.9 | chunks=13 rsc=0 |
| `stage1_cdp` | 0 | 14.1 | scripts=57 xhr_json=2 |
| `stage1_subdomains` | 124 | 25.6 | 38 found -> 19 live |
| `stage1_katana` | 124 | 90.2 | urls=2064 chunks=295 |
| `stage2_ast` | 0 | 1.2 | parsed=89 routes=7 sdks=0 maps=0 |
| `stage2_webcrack` | 0 | 14.2 | outputs=16 |
| `stage2_ast` | 0 | 1.2 | parsed=95 routes=7 sdks=0 maps=0 |
| `stage2_trufflehog` | 0 | 2.0 | findings=1 |
| `stage2_chunks` | 0 | 39.4 | downloaded=169 public_maps=0 |
| `stage3_httpx` | 2 | 0.4 | candidates=800 live200=0 |
