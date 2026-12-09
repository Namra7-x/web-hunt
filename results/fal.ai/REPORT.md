# AI Leak Hunt Report: `fal.ai`

- **Target:** https://fal.ai/
- **Duration:** `0:47` (46.7s)
- **Chunks Analyzed:** 185 (`files_parsed=104`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 26.5 |
| Stage 2 (Chunks + AST) | 8.0 |
| Stage 3 (Active Prober) | 12.0 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.fal.ai/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://fal.ai/relay-fal/array/phc_BkrygUwvQjwRHnwDjFQtoY77ts2fse3HVTHQUJk5BNO/config` |
| 200 | `cdp_xhr` | `https://fal.ai/relay-fal/flags?v=4` |
| 200 | `cdp_xhr` | `https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=minimax/h3-max/reference-to-video` |
| 200 | `probe` | `https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=minimax%2Fh3-max%2Freference-to-video` |

### Feature Flag SDK Replays

- `posthog` (`https://us.i.posthog.com/decide?v=3`)

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://fal.ai/relay-fal/array/phc_BkrygUwvQjwRHnwDjFQtoY77ts2fse3HVTHQUJk5BNO/config` — flags: `hasFeatureFlags`; config: sdkVersion, consoleLogRecordingEnabled, endpoint, recorderVersion, urlBlocklist, urlTriggers, version, urlAllowlist, urlAllowlistEnforced
- `https://fal.ai/relay-fal/flags?v=4` — flags: `errorsWhileComputingFlags`
- `https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=minimax/h3-max/reference-to-video` — config: url, image_url, end_image_url, reference_video_urls, reference_image_urls, target_audio_url, reference_audio_urls, middle_image_url, response_url, status_url
- `https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=minimax%2Fh3-max%2Freference-to-video` — config: url, image_url, end_image_url, reference_video_urls, reference_image_urls, target_audio_url, reference_audio_urls, middle_image_url, response_url, status_url
- `posthog` via `https://us.i.posthog.com/decide?v=3` — flags: `errorsWhileComputingFlags`

- **Agent handoff:** `agent_context.json` (40639 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://fal.ai/api/auth/v2/email/authenticator/verify` |
| 405 | `https://fal.ai/api/auth/v2/email/authenticator/setup` |
| 405 | `https://fal.ai/api/auth/v2/email/verify` |
| 401 | `https://fal.ai/api/billing/stripe-payment-methods` |
| 405 | `https://fal.ai/api/auth/v2/email/start` |
| 405 | `https://fal.ai/api/auth/v2/email/resend` |
| 403 | `https://fal.ai/api/fal/proxy` |
| 405 | `https://fal.ai/api/fal/stream/sign` |
| 405 | `https://fal.ai/api/fal/realtime-token` |
| 405 | `https://fal.ai/api/guest/verify` |
| 405 | `https://fal.ai/api/verify-content/upload-url` |
| 405 | `https://fal.ai/api/verify-content` |
| 405 | `https://fal.ai/relay-fal/flags?v=4` |
| 405 | `https://fal.ai/relay-fal/flags/?v=4` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.0 | chunks=0 rsc=0 |
| `stage1_cdp` | 0 | 17.3 | scripts=156 xhr_json=4 |
| `stage1_subdomains` | 124 | 26.5 | 1000 found -> 10 live |
| `stage2_ast` | 0 | 1.2 | parsed=104 routes=254 sdks=1 maps=0 |
| `stage2_chunks` | 0 | 8.0 | downloaded=185 public_maps=0 |
