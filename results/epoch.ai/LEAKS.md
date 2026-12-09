# AI Leak Hunt Report: `epoch.ai`

- **Target:** https://epoch.ai/eci
- **Duration:** `0:23` (23.4s)
- **Chunks Analyzed:** 69 (`files_parsed=57`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 11.7 |
| Stage 2 (Chunks + AST) | 6.0 |
| Stage 3 (Active Prober) | 5.5 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://analytics.ahrefs.com/api/event` |
| 200 | `cdp_xhr` | `https://epoch.ai/data/interpreting_eci.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://epoch.ai/data/interpreting_eci.json` — models: `Cerebras-GPT-13B`, `Dolly 2.0-12b`, `RedPajama-INCITE-7B-Base`, `open_llama_7b`, `StarCoder 2 3B`, `DeepSeek Coder 6.7B`, `Qwen2.5-Coder-0.5B`, `Phi-1.5`, `XGen-7B`, `StarCoder 2 7B`, `Falcon-7B`, `MPT-7B`, `CodeQwen1.5-7B`, `Gemma 2B`, `vicuna-13b-v1.1`

- **Agent handoff:** `agent_context.json` (189151 bytes) + `top_chunks/` (15 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.8 | chunks=3 rsc=0 |
| `stage1_subdomains` | 0 | 10.8 | 30 found -> 15 live |
| `stage1_cdp` | 0 | 11.7 | scripts=59 xhr_json=2 |
| `stage2_ast` | 0 | 0.4 | parsed=57 routes=1 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 6.0 | downloaded=69 public_maps=0 |
