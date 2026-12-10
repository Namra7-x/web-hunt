# AI Leak Hunt Report: `gemini.google.com`

- **Target:** https://gemini.google.com/
- **Duration:** `3:55` (235.4s)
- **Chunks Analyzed:** 24 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 180.9 |
| Stage 2 (Chunks + AST) | 6.6 |
| Stage 3 (Active Prober) | 47.7 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://ogads-pa.clients6.google.com/$rpc/google.internal.onegoogle.asyncdata.v1.AsyncDataService/GetAsyncData` |
| 200 | `cdp_xhr` | `https://waa-pa.clients6.google.com/$rpc/google.internal.waa.v1.Waa/Create` |
| 200 | `cdp_body` | `https://play.google.com/log?format=json&hasfast=true` |
| 200 | `probe` | `https://gemini.google.com/_/BardChatUi/manifest.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://gemini.google.com/_/BardChatUi/manifest.json` — config: start_url, url

- **Agent handoff:** `agent_context.json` (59624 bytes) + `top_chunks/` (11 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1516` URLs (`katana_urls.txt`)
- TruffleHog offline scan (26 findings, redacted; detectors: GoogleGeminiAPIKey, Yelp)
- Gitleaks offline scan (21 findings, redacted; rules: gcp-api-key)
- httpx live-200 verified: `421` URLs (`httpx.jsonl`)
- Subdomain brute/alterx new: brute=`1` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `35` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1034741&bl=boq_gemini-web-uiserver_20261209.12_p0&f.sid=-3451875854322965254&hl=en-US&rpcids=o30O0e&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1034656&bl=boq_gemini-web-uiserver_20261209.12_p0&f.sid=8845193442740332462&hl=en-US&rpcids=cYRIkd&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1034634&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3554713260758009188&hl=en-US&rpcids=o30O0e&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1034755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=ku4Jyf&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1034728&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3740270173403975902&hl=en-US&rpcids=ku4Jyf&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1134634&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3554713260758009188&hl=en-US&rpcids=ku4Jyf&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1134728&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3740270173403975902&hl=en-US&rpcids=o30O0e&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1134656&bl=boq_gemini-web-uiserver_20261209.12_p0&f.sid=8845193442740332462&hl=en-US&rpcids=cCSu7&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=134634&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3554713260758009188&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1134755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=o30O0e&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1134741&bl=boq_gemini-web-uiserver_20261209.12_p0&f.sid=-3451875854322965254&hl=en-US&rpcids=ku4Jyf&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1234634&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3554713260758009188&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1334728&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3740270173403975902&hl=en-US&rpcids=mKgD2d&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1234799&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-5739875387262584943&hl=en-US&rpcids=mKgD2d&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1234656&bl=boq_gemini-web-uiserver_20261209.12_p0&f.sid=8845193442740332462&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1334634&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3554713260758009188&hl=en-US&rpcids=mKgD2d&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1234728&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3740270173403975902&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1334741&bl=boq_gemini-web-uiserver_20261209.12_p0&f.sid=-3451875854322965254&hl=en-US&rpcids=mKgD2d&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=134799&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-5739875387262584943&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1134799&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-5739875387262584943&hl=en-US&rpcids=o30O0e&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1234741&bl=boq_gemini-web-uiserver_20261209.12_p0&f.sid=-3451875854322965254&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1234755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=mKgD2d&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1334755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=134741&bl=boq_gemini-web-uiserver_20261209.12_p0&f.sid=-3451875854322965254&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1534755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=cCSu7&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1034799&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-5739875387262584943&hl=en-US&rpcids=ku4Jyf&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1834755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=XhaU0b&rt=c&source-path=%2Fimage` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1734755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=mKgD2d&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1334799&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-5739875387262584943&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1634755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=134755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=134728&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3740270173403975902&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1934755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=CNgdBe&rt=c&source-path=%2Fimage` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=1434755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=CNgdBe&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=2234755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=cCSu7&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=134656&bl=boq_gemini-web-uiserver_20261209.12_p0&f.sid=8845193442740332462&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=234656&bl=boq_gemini-web-uiserver_20261209.12_p0&f.sid=8845193442740332462&hl=en-US&rpcids=K4WWud&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=2334755&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=-8245454284782480390&hl=en-US&rpcids=aPya6c&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=234728&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3740270173403975902&hl=en-US&rpcids=K4WWud&rt=c&source-path=%2Fapp` |
| 405 | `https://gemini.google.com/_/BardChatUi/data/batchexecute?_reqid=234634&bl=boq_gemini-web-uiserver_20261209.08_p0&f.sid=3554713260758009188&hl=en-US&rpcids=K4WWud&rt=c&source-path=%2Fapp` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.5 | chunks=1 rsc=0 |
| `stage1_cdp` | 0 | 11.7 | scripts=1 xhr_json=3 |
| `stage1_bruteforce` | 0 | 2.4 | new=1 |
| `stage1_alterx` | 0 | 0.4 | candidates=0 |
| `stage1_subdomains` | 0 | 18.7 | degraded(rc=124 subfinder timeout): 1 found -> 1 live |
| `stage1_camoufox` | 0 | 11.7 | mode=camoufox scripts=1 xhr_json=5 |
| `stage1_katana` | 0 | 150.5 | degraded(rc=124 timeout): urls=1516 (std=951 headless=565) chunks=34 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.4 | findings=26 |
| `stage2_gitleaks` | 0 | 0.8 | findings=21 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.2 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 6.6 | downloaded=24 public_maps=0 |
| `stage3_httpx` | 0 | 43.4 | candidates=607 live200=421 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 0.4 | degraded(rc=124/2): targets=1 found200=0 |
