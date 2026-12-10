# AI Leak Hunt Report: `jules.google.com`

- **Target:** https://jules.google.com/
- **Duration:** `2:41` (161.4s)
- **Chunks Analyzed:** 19 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 144.5 |
| Stage 2 (Chunks + AST) | 4.9 |
| Stage 3 (Active Prober) | 11.9 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://ogads-pa.clients6.google.com/$rpc/google.internal.onegoogle.asyncdata.v1.AsyncDataService/GetAsyncData` |
| 200 | `cdp_xhr` | `https://jules.google/docs/changelog.json` |
| 200 | `cdp_body` | `https://play.google.com/log?format=json&hasfast=true` |
| 200 | `probe` | `https://jules.google.com/robots.txt` |

## Inside the 200 JSONs (models / flags / pricing / config)

_No model/flag/pricing keys extracted from captured JSONs._

- **Agent handoff:** `agent_context.json` (37245 bytes) + `top_chunks/` (8 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `1082` URLs (`katana_urls.txt`)
- httpx live-200 verified: `108` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `2` (`ferox_words.txt` mined+curated)
- Provenance/raw graph: `41` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=1052635&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-5000135438546178915&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=1052567&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-1088146844146901989&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=1152644&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=1934848222351829207&hl=en-US&rpcids=DrvqKc&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152567&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-1088146844146901989&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=1052684&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=5440823307455894799&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=1052666&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=1968285182113802479&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152586&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=7324500496707056532&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152644&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=1934848222351829207&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=1052644&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=1934848222351829207&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152635&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-5000135438546178915&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152657&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-1565402119910503763&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152666&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=1968285182113802479&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152675&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-6018373289859419464&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152680&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=8636924135849229302&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152684&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.retries=1&f.sid=5440823307455894799&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152684&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=5440823307455894799&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=252567&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-1088146844146901989&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=152697&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-3297199974423518353&hl=en-US&rpcids=VjAv3d&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=252586&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=7324500496707056532&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=252635&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-5000135438546178915&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=252666&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=1968285182113802479&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=252680&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=8636924135849229302&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=252675&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-6018373289859419464&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=252697&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-3297199974423518353&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=352567&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-1088146844146901989&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=252657&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-1565402119910503763&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=252644&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=1934848222351829207&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=352586&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=7324500496707056532&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=352666&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=1968285182113802479&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=252684&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=5440823307455894799&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=352680&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=8636924135849229302&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=352697&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-3297199974423518353&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=352675&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-6018373289859419464&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=352657&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-1565402119910503763&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2Fsession%2Freadonly` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=352684&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=5440823307455894799&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=352644&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=1934848222351829207&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=352635&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-5000135438546178915&hl=en-US&rpcids=p1Takd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=452586&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=7324500496707056532&hl=en-US&rpcids=YqkSHd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=452644&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=1934848222351829207&hl=en-US&rpcids=YqkSHd&rt=c&source-path=%2F` |
| 405 | `https://jules.google.com/_/Swebot/data/batchexecute?_reqid=452567&bl=boq_labs-language-aida-swebot-uiserver_20261208.01_p0&f.sid=-1088146844146901989&hl=en-US&rpcids=YqkSHd&rt=c&source-path=%2F` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 0.8 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 12.6 | scripts=0 xhr_json=3 |
| `stage1_bruteforce` | 0 | 1.6 | new=0 |
| `stage1_alterx` | 0 | 0.0 | alterx missing (optional) |
| `stage1_subdomains` | 0 | 16.7 | degraded(rc=124 subfinder timeout): 0 found -> 0 live |
| `stage1_camoufox` | 0 | 10.1 | mode=camoufox scripts=0 xhr_json=5 |
| `stage1_katana` | 0 | 117.8 | degraded(rc=124 timeout): urls=1082 (std=912 headless=170) chunks=5 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 1.6 | findings=0 |
| `stage2_gitleaks` | 0 | 0.4 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 1.2 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 4.9 | downloaded=19 public_maps=0 |
| `stage3_httpx` | 0 | 7.2 | candidates=217 live200=108 |
| `stage3_nuclei` | 0 | 0.4 | targets=1 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 2.0 | targets=1 found200=2 |
