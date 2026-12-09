# AI Leak Hunt Report: `cursor.com`

- **Target:** https://cursor.com/cursorbench
- **Duration:** `0:35` (34.7s)
- **Chunks Analyzed:** 79 (`files_parsed=58`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 16.1 |
| Stage 2 (Chunks + AST) | 12.5 |
| Stage 3 (Active Prober) | 5.9 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.cursor.com/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://cdn.cookielaw.org/consent/01a048b3-9b39-7abe-bf16-87d8ac50cff5/01a048b3-9b39-7abe-bf16-87d8ac50cff5.json` |
| 200 | `cdp_xhr` | `https://cdn.cookielaw.org/consent/01a048b3-9b39-7abe-bf16-87d8ac50cff5/01a1137e-617b-7cc8-8d94-d7ed3b65f2a1/en-us.json` |
| 200 | `cdp_xhr` | `https://cdn.cookielaw.org/scripttemplates/202609.1.0/assets/otFloatingRounded.json` |
| 200 | `cdp_xhr` | `https://cdn.cookielaw.org/scripttemplates/202609.1.0/assets/v2/otPcCenter.json` |
| 200 | `cdp_xhr` | `https://0ay7zb.cursor.com/api/v1/track?key=6f091e8fd6f3c36209a1e08f140c7a4b334baea548f4702052f0732f8d577990` |
| 200 | `cdp_xhr` | `https://cdn.cookielaw.org/consent/019d4c7f-a98a-79a0-bb95-30f8d2470292/019d4c7f-a98a-79a0-bb95-30f8d2470292.json` |
| 200 | `cdp_xhr` | `https://cdn.cookielaw.org/consent/019d4c7f-a98a-79a0-bb95-30f8d2470292/01a1137a-474a-7c3b-bb54-3f8fb9473a97/en-us.json` |
| 200 | `cdp_xhr` | `https://cdn.cookielaw.org/scripttemplates/202603.1.0/assets/otFloatingRounded.json` |
| 200 | `cdp_xhr` | `https://cdn.cookielaw.org/scripttemplates/202603.1.0/assets/v2/otPcCenter.json` |
| 200 | `cdp_xhr` | `https://grok.com/mp/track?verbose=1&ip=1&_=1796829759113` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://cdn.cookielaw.org/consent/01a048b3-9b39-7abe-bf16-87d8ac50cff5/01a048b3-9b39-7abe-bf16-87d8ac50cff5.json` — config: CookieSPAEnabled, CookieSameSiteNoneEnabled, CookieV2CSPEnabled, MultiVariantTestingEnabled, Version, GeolocationUrl, BulkDomainCheckUrl, ScriptDynamicLoadEnabled, RemoteActionsEnabled, WebFormIntegrationEnabled
- `https://cdn.cookielaw.org/consent/01a048b3-9b39-7abe-bf16-87d8ac50cff5/01a1137e-617b-7cc8-8d94-d7ed3b65f2a1/en-us.json` — models: `opt-out`; flags: `AGEGATEReasonID=93266b75-d2cf-4cf4-a497-20c0691b8360`; config: IabThirdPartyCookieUrl, PCShowCookieHost, AllowHostOptOut, IabLegalTextUrl, PCCListHost, PCFooterLogoUrl, PCFooterCookieProLogoUrl, GlobalOptOutFormURL, GlobalOptOutEnabled, IsLifespanEnabled
- `https://cdn.cookielaw.org/consent/019d4c7f-a98a-79a0-bb95-30f8d2470292/019d4c7f-a98a-79a0-bb95-30f8d2470292.json` — config: CookieSPAEnabled, CookieSameSiteNoneEnabled, CookieV2CSPEnabled, MultiVariantTestingEnabled, Version, GeolocationUrl, BulkDomainCheckUrl, ScriptDynamicLoadEnabled, RemoteActionsEnabled, WebFormIntegrationEnabled
- `https://cdn.cookielaw.org/consent/019d4c7f-a98a-79a0-bb95-30f8d2470292/01a1137a-474a-7c3b-bb54-3f8fb9473a97/en-us.json` — models: `opt-out`; config: IabThirdPartyCookieUrl, PCShowCookieHost, AllowHostOptOut, IabLegalTextUrl, PCCListHost, PCFooterLogoUrl, PCFooterCookieProLogoUrl, GlobalOptOutFormURL, GlobalOptOutEnabled, IsLifespanEnabled

- **Agent handoff:** `agent_context.json` (348466 bytes) + `top_chunks/` (17 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://0ay7zb.cursor.com/api/v1/track?key=6f091e8fd6f3c36209a1e08f140c7a4b334baea548f4702052f0732f8d577990` |
| 405 | `https://cursor.com/ht/v1/identify` |
| 405 | `https://cursor.com/ht/v1/track` |
| 405 | `https://cursor.com/ht/v1/page` |
| 403 | `https://cursor.com/statsig-proxy/v1/initialize?k=client-Bm4HJ0aDjXHQVsoACMREyLNxm5p6zzuzhO50MgtoT5D&se=1&sid=7380310a-7d8b-4321-abcb-8120f8bf5fac&st=javascript-client-react&sv=3.32.2&t=1796829746717` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 2.9 | chunks=19 rsc=0 |
| `stage1_subdomains` | 124 | 15.6 | 0 found -> 0 live |
| `stage1_cdp` | 0 | 16.1 | scripts=29 xhr_json=12 |
| `stage2_ast` | 0 | 0.4 | parsed=58 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 12.5 | downloaded=79 public_maps=0 |
