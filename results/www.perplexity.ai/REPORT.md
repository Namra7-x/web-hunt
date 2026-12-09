# AI Leak Hunt Report: `www.perplexity.ai`

- **Target:** https://www.perplexity.ai/
- **Duration:** `2:21` (141.0s)
- **Chunks Analyzed:** 1549 (`files_parsed=1333`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 43.4 |
| Stage 2 (Chunks + AST) | 80.9 |
| Stage 3 (Active Prober) | 14.4 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://experimentation-cdn.perplexity.ai/_feature-flags/web/v3/2f2fc7f2e9ce13b09b84f63d54d0b4a5/63049ba1b9ba27e51fe4c01c0291faba/latest.json` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/api/auth/session?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/api/bot-assessment` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/api/auth/providers?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/user/info?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/models/config/v2?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/billing/asi-access-decision?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/billing/ubb-config?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/academic/check-edu-institution?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/visitor/information?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/autosuggest/list-autosuggest?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/homepage-widgets/upsell?location=homepage&version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/computer/menu?limit=100&side_chat_available=false&fork_available=true&terminal_available=true&menu_pages_available=true&local_browser_available=false&local_browser_installable=true&version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/event/analytics` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/sources?limit=40&group_by_family=true&product_surface=ask&supported_exec_envs=mcp%2Cnative_api&version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/visitor/consent-requirement?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/sources?limit=24&filter_by=connected&use_catalog=true&product_surface=computer&include_plugin_membership=true&version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://abby-edge.perplexity.ai/api/feature-flags/63049ba1b9ba27e51fe4c01c0291faba/assignments` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/sidebar/upsell/?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://www.perplexity.ai/rest/visitor/advertising-measurement-switches?version=2.18&source=default` |
| 200 | `cdp_xhr` | `https://google.com/.well-known/web-identity` |
| 200 | `cdp_body` | `https://sdk-api-v1.singular.net/api/v1/event?current_device_time=1796837413&event_id=c7dae5ff-3c77-427f-a006-d2c1ce7a35e4&conversion_event=true&k=SDID&a=perplexity_ai_039eb8fb&p=Web&i=ai.perplexity&screen_height=800&screen_width=1280&sdk=WebSDK-v1.4.8&singular_instance_id=406033fa-14f5-4ebc-8989-dae5ec02a028&sdid=5311a092-9c00-4fd7-8878-5cbb19d3b21c&storage_type=local&timezone=GMT%2B0000&touchpoint_timestamp=1796837413&u=5311a092-9c00-4fd7-8878-5cbb19d3b21c&n=__PAGE_VISIT__&is_revenue_event=false&first=true&is_after_conversion_event=false&s=c940067b-d0dc-4d8a-a7af-da61834c70ea&is_first_visit=true&is_page_refreshed=false&sdid_persist_mode=auto&is_first_page_visit_in_session=true&ecid=5311a092-9c00-4fd7-8878-5cbb19d3b21c&os=Linux&lag=1&h=e88c178d0574bbc209a387c23c914757a10649c0` |
| 200 | `cdp_body` | `https://sdk-api-v1.singular.net/api/v1/event?current_device_time=1796837413&event_id=7d68c3e3-82ff-4c7e-9286-16adae8b24c8&conversion_event=false&k=SDID&a=perplexity_ai_039eb8fb&p=Web&i=ai.perplexity&screen_height=800&screen_width=1280&sdk=WebSDK-v1.4.8&singular_instance_id=406033fa-14f5-4ebc-8989-dae5ec02a028&sdid=5311a092-9c00-4fd7-8878-5cbb19d3b21c&storage_type=local&timezone=GMT%2B0000&touchpoint_timestamp=1796837413&u=5311a092-9c00-4fd7-8878-5cbb19d3b21c&n=initialized%20singular&is_revenue_event=false&first=true&is_after_conversion_event=false&os=Linux&s=c940067b-d0dc-4d8a-a7af-da61834c70ea&lag=1&h=2b6df2238c4f784c51b286168e46604841d19c55` |
| 200 | `camoufox_xhr` | `https://www.perplexity.ai/rest/computer/menu?limit=100&side_chat_available=false&fork_available=true&terminal_available=true&menu_pages_available=true&local_browser_available=false&local_browser_installable=false&version=2.18&source=default` |
| 200 | `probe` | `https://frontend-cdn.perplexity.ai/_min-version-refresh/min-version-refresh.json` |
| 200 | `probe` | `https://www.perplexity.ai/api/auth/csrf` |
| 200 | `probe` | `https://www.perplexity.ai/api/auth/linked-accounts` |
| 200 | `probe` | `https://www.perplexity.ai/api/auth/providers?source=default&version=2.18` |
| 200 | `probe` | `https://www.perplexity.ai/api/auth/providers` |
| 200 | `probe` | `https://www.perplexity.ai/api/auth/session` |
| 200 | `probe` | `https://www.perplexity.ai/api/auth/session?source=default&version=2.18` |
| 200 | `probe` | `https://www.perplexity.ai/api/decagon/user-auth` |
| 200 | `probe` | `https://www.perplexity.ai/manifest.json` |
| 200 | `probe` | `https://www.perplexity.ai/opensearch.xml` |
| 200 | `probe` | `https://www.perplexity.ai/rest/academic/check-edu-institution` |
| 200 | `probe` | `https://www.perplexity.ai/rest/academic/check-edu-institution?source=default&version=2.18` |
| 200 | `probe` | `https://www.perplexity.ai/mintlify-assets/_mintlify/favicons/perplexity-help-center/iJ3pghdnPanj0PPE/_generated/favicon/browserconfig.xml` |
| 200 | `probe` | `https://www.perplexity.ai/rest/billing/asi-access-decision?source=default&version=2.18` |
| 200 | `probe` | `https://www.perplexity.ai/rest/billing/limited-free-tier-trial-eligibility` |
| 200 | `probe` | `https://www.perplexity.ai/rest/billing/ubb-config` |
| 200 | `probe` | `https://www.perplexity.ai/rest/billing/ubb-config?source=default&version=2.18` |
| 200 | `probe` | `https://www.perplexity.ai/rest/commands/available` |
| 200 | `probe` | `https://www.perplexity.ai/rest/computer/menu` |
| 200 | `probe` | `https://www.perplexity.ai/rest/computer/menu?fork_available=true&limit=100&local_browser_available=false&local_browser_installable=false&menu_pages_available=true&side_chat_available=false&source=default&terminal_available=true&version=2.18` |
| 200 | `probe` | `https://www.perplexity.ai/rest/computer/menu?fork_available=true&limit=100&local_browser_available=false&local_browser_installable=true&menu_pages_available=true&side_chat_available=false&source=default&terminal_available=true&version=2.18` |
| 200 | `probe` | `https://www.perplexity.ai/rest/enterprise/user/organization` |
| 200 | `probe` | `https://www.perplexity.ai/rest/enterprise/user/organization/members` |
| 200 | `probe` | `https://www.perplexity.ai/rest/collections/list_user_collections` |
| 200 | `probe` | `https://www.perplexity.ai/rest/enterprise/user/pending-invitation` |
| 200 | `probe` | `https://www.perplexity.ai/rest/enterprise/v2/user/org-suggestions` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://experimentation-cdn.perplexity.ai/_feature-flags/web/v3/2f2fc7f2e9ce13b09b84f63d54d0b4a5/63049ba1b9ba27e51fe4c01c0291faba/latest.json` — models: `meta-analysis`; flags: `__ffn3_02SzC8w2po27popQoquKPqy3WSMtiDy3hu4dhNDodliXyTDYS9g9_gAUIVAt7wbV8IpnJxW819kq3GdcCd5QqXD2fOsH7jWGdcOlPB2cMV2DGOcWZ`, `__ffn3_0JEk2v2KrlBrmpwLNTIuWxBUUlv_GDUgaEHtZFrtw7AHRGep1BrQCcNskRHgZffpWocEOpPCPT9iGDt-J1oSiBrRiTBk48Whi9W2ReplxUgUwlj-K`, `__ffn3_1_DYVpSevKn-hs-vzIvXzDn8SiEucZ55bOVadVS_nJ9sU3QHA0s07DKWkJ-iE0ldED-NfdahazftWiedZ2pKkRl7oHQ-rHEmd37EsRgc6fMpt-ciQ`, `__ffn3_4bfsxRTv6HieUFRe1wSQQqdVSXOTMoX93ZLr-V6NG7TM954Q6WDAbMHOcvBSfRzYvwAdjtSa_su7mtJlRiM9b69j9KSvjPWjanfGDk1lktA`, `__ffn3_613AOuSmvaIddBmeFm6zcDy9kJ991E3bQg9bYaCN7PGdrUI6uJSbyu2CJa9MpsbsED_uuLJt8QJcIohaOm0ek7cEVulIE6FYjJzOFcqV8VIu4k_tl`, `__ffn3_CkILfQxbnFv_KhSgOp8s5im9aeNUiBhe2ouP-jM0JPbTt0G0MMXS4NssigZlVH5XG-vm6Mi4NZK6-o64sA7T7bwe1urhiMRYk3sSa6mrnp8PCa3J9`, `__ffn3_Nf-GHVbwKrL4zWvtXCYiPEnQxTOTDWbBgc4ZIkY0_HfPj5vFMwJ1ugAs7hXOENjGLaOc35W4R6b99RAI43pyXh2NdgJPhTnRP5ZUcPQ0aDc`, `__ffn3_O-Gb2OdXjjmC1XSZYwPgtJy8zlaiE2JDqZOqpgDmvkZgBDBJiaxdLzKwKh5rtPqEdospic6N52jBb86bInKeOuZBpA6RW3iyqZWNxYCaF-v64hUXP`, `__ffn3_OayCWyCbWAm7BbJMP7-_JgXtRM9bO2wvUYr2VHV8lvr9AECrE0teYg0CoYYvoiVqBnz2Cc02HR0J1SgD06A36czzSxBm5qv8ljfS21mOCG8EomANu`, `__ffn3_W9IbTKHnvmOtM4MbFrHT1oK-DNeh1b0SU8eyqKNgrPhG5hZdpQ6nw0KrkEWmV5X88mu--tA2xd9SWOy9Di5Sh89Ntl4zfb3tlkxNHoAa`, `__ffn3_W9a3VfucpoTpp9qRpt385-dfs2Udig8fPCYPoIzUP7GiRskr3v2eR_kkzv2RhHx6YcLq2Z4g4iGMVQRr8XOD0KVAHfXJcHV69WQMTMeiFIy8ZriPb`, `__ffn3_Wjwp1zRYM3-YlKA9oJLA7qZ4oB5JAf6emzvrF_ol1cDzTmy7zbZh-7arJXFp7jze6mhBFKPhfPzdYChT0XSrXHME__RiNcElg7TVD-xWRXjCFV1DS`, `__ffn3_bASDnUpW7fCCrDAuQC7_vS5-lGIx4OcHUXmVxVNHtZ2jNsyZBpuwVJ4V3aGEemiagRxH-4OYTIdiFCeubNxDNt8sjl08BHWH5BnT-BcxiVRdLbdji`, `__ffn3_dObvd-KYtCpx6qV-zGTkHnP4n-ipqLzR0niu0hmzJSZfwePq5HYOhH9_eff_7yFt2nNAOJUf8sbqk6xBx1ChgpvxHBrRCr4wJ8G3WV2QBxc`, `__ffn3_fk6cYpaYqyTAEtWCQ-B_vgmHsVXqVUuBIYgcPHkrybQ9ZR8lQZTN86ek-upmbB-BPQu6ITXJC8M6jx7wjLfKsoXwG3yLSHaZtek6uH0T6zAqhdpt`; config: environment, schemaVersion, version, provider, prompt_version, read_enabled
- `https://www.perplexity.ai/api/bot-assessment` — pricing/tier: `corporateProxy=False`
- `https://www.perplexity.ai/api/auth/providers?version=2.18&source=default` — config: callbackUrl, signinUrl
- `https://www.perplexity.ai/rest/user/info?version=2.18&source=default` — config: home_host
- `https://www.perplexity.ai/rest/models/config/v2?version=2.18&source=default` — models: `pplx_asi_fable_5`, `pplx_asi_gpt_6_2_astra`, `pplx_asi_opus`, `pplx_asi_sonnet`, `pplx_asi_grok`, `pplx_asi_kimi_k3`, `pplx_asi_glm_5_3`, `pplx_asi_glm`, `pplx_asi_opus_fast`, `pplx_asi_gemini_neon`, `pplx_asi_gemini_4_carbon`, `pplx_asi_gpt_6_2_sol`, `GPT-6.2 Sol`, `GPT-6.2 Astra`, `nv_nemotron_3_5_super`; pricing/tier: `subscription_tier=pro`, `subscription_tier=max`; config: icon_url, icon_dark_url, provider
- `https://www.perplexity.ai/rest/billing/asi-access-decision?version=2.18&source=default` — pricing/tier: `can_access_org_credits_page=False`, `requires_explicit_resume_after_credit_refill=False`, `is_out_of_credits=True`
- `https://www.perplexity.ai/rest/billing/ubb-config?version=2.18&source=default` — pricing/tier: `credit_balance_threshold_cents=0`, `usd_cents_to_credits=1`, `default_spending_limit_cents=20000`, `promotional_credit_grant_deadline_unix=1802822400`, `promotional_credit_grant_amount_cents=40000`, `promotional_credit_grant_name=Feb 2026 Enterprise Max Bonus Credit`, `promotional_credit_grant_priority=20`, `promotional_credit_grant_expires_in_days=30`, `pro_plan_monthly_credits=500`, `max_plan_monthly_credits=15000`
- `https://www.perplexity.ai/rest/computer/menu?limit=100&side_chat_available=false&fork_available=true&terminal_available=true&menu_pages_available=true&local_browser_available=false&local_browser_installable=true&version=2.18&source=default` — config: hero_image_url
- `https://www.perplexity.ai/rest/sources?limit=40&group_by_family=true&product_surface=ask&supported_exec_envs=mcp%2Cnative_api&version=2.18&source=default` — config: icon_url, icon_url_dark, provider, website_url, support_url, documentation_url
- `https://www.perplexity.ai/rest/visitor/consent-requirement?version=2.18&source=default` — config: conversion_reason, policy_version
- `https://abby-edge.perplexity.ai/api/feature-flags/63049ba1b9ba27e51fe4c01c0291faba/assignments` — config: environment, samples/edge_banner_enabled
- `https://www.perplexity.ai/rest/visitor/advertising-measurement-switches?version=2.18&source=default` — config: global_enabled, enabled_program_ids, policy_version
- `https://google.com/.well-known/web-identity` — config: provider_urls, accounts_endpoint, login_url
- `https://www.perplexity.ai/rest/computer/menu?limit=100&side_chat_available=false&fork_available=true&terminal_available=true&menu_pages_available=true&local_browser_available=false&local_browser_installable=false&version=2.18&source=default` — config: hero_image_url
- `https://www.perplexity.ai/api/auth/providers?source=default&version=2.18` — config: callbackUrl, signinUrl
- `https://www.perplexity.ai/api/auth/providers` — config: callbackUrl, signinUrl

- **Agent handoff:** `agent_context.json` (1184229 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes

### Public Sourcemaps (`.js.map`)

- `https://ah-cdn.merge.dev/initialize.js.map`

### Deep-Dig Tool Outputs

- Katana crawl candidates: `85` URLs (`katana_urls.txt`)
- Sourcemap-unpacked original sources: `19` files (`sourcemaps_unpacked/`, copied into chunks for AST)
- webcrack unpacked/deobfuscated outputs: `26` files (in chunks as `wc_*.js`)
- TruffleHog offline scan (12 findings, redacted; detectors: Box, DatadogApikey)
- Provenance/raw graph: `1807` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

_Cloudflare challenge detected on this host — global `403` responses suppressed as auth-gated routes; genuine `401`/`405` routes retained below._

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 405 | `https://count.perplexity.ai/api/v1/bs?bh=618b666a7a0ecf98337180c96a2fbbdfa2eb8e04754144bbb6311d6620fc62f0&iv=7` |
| 405 | `https://count.perplexity.ai/api/v1/fm?v=fdd7af4d-c73e-4525-8b76-247476635612` |
| 405 | `https://count.perplexity.ai/api/v1/fm?v=209748f8-933a-497f-9450-6ea898b0fa27` |
| 401 | `https://api.cloudinary.com/v1_1/pplx/image/download` |
| 401 | `https://www.perplexity.ai/api/auth/phone-verification/status` |
| 401 | `https://www.perplexity.ai/api/graphql` |
| 401 | `https://www.perplexity.ai/api/user` |
| 401 | `https://www.perplexity.ai/rest/assets/` |
| 405 | `https://www.perplexity.ai/rest/assets/list/search` |
| 405 | `https://www.perplexity.ai/rest/article/sections/layout` |
| 401 | `https://www.perplexity.ai/rest/assets/pins` |
| 401 | `https://www.perplexity.ai/rest/assets/shared-with-me` |
| 405 | `https://www.perplexity.ai/rest/assets/search` |
| 401 | `https://www.perplexity.ai/rest/automations/has_unread` |
| 405 | `https://www.perplexity.ai/rest/automations/slack/direct-message-setup` |
| 401 | `https://www.perplexity.ai/rest/automations` |
| 405 | `https://www.perplexity.ai/rest/autosuggest/list-autosuggest?source=default&version=2.18` |
| 401 | `https://www.perplexity.ai/rest/billing/account-promo-message` |
| 405 | `https://www.perplexity.ai/rest/billing/braintree/claim-retention-offer` |
| 405 | `https://www.perplexity.ai/rest/billing/braintree/renew-subscription` |
| 405 | `https://www.perplexity.ai/rest/billing/braintree/cancel-subscription` |
| 405 | `https://www.perplexity.ai/rest/billing/create-government-subscription` |
| 401 | `https://www.perplexity.ai/rest/billing/credits` |
| 405 | `https://www.perplexity.ai/rest/billing/credits/check` |
| 401 | `https://www.perplexity.ai/rest/billing/credits/computer-submit-gate` |
| 401 | `https://www.perplexity.ai/rest/billing/credits/balance` |
| 401 | `https://www.perplexity.ai/rest/billing/organization/credits/budgets` |
| 401 | `https://www.perplexity.ai/rest/billing/organization/credits` |
| 405 | `https://www.perplexity.ai/rest/billing/organization/enterprise-concierge/claim` |
| 401 | `https://www.perplexity.ai/rest/billing/organization/credits/purchase-terms` |
| 401 | `https://www.perplexity.ai/rest/billing/quota` |
| 401 | `https://www.perplexity.ai/rest/billing/organization/enterprise-concierge/offer` |
| 401 | `https://www.perplexity.ai/rest/billing/quota/allowances` |
| 405 | `https://www.perplexity.ai/rest/billing/subscription-transfer/execute` |
| 401 | `https://www.perplexity.ai/rest/billing/credits/topup-context` |
| 405 | `https://www.perplexity.ai/rest/billing/subscription-transfer/initiate` |
| 405 | `https://www.perplexity.ai/rest/billing/subscription/pay-now` |
| 405 | `https://www.perplexity.ai/rest/browser/classify` |
| 405 | `https://www.perplexity.ai/rest/browser/tool_failure` |
| 405 | `https://www.perplexity.ai/rest/browser/client_payload` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.5 | chunks=0 rsc=0 |
| `stage1_subdomains` | 0 | 8.3 | 427 found -> 145 live |
| `stage1_cdp` | 0 | 12.2 | scripts=185 xhr_json=28 |
| `stage1_camoufox` | 0 | 18.2 | mode=camoufox scripts=187 xhr_json=49 |
| `stage1_katana` | 0 | 13.0 | urls=85 chunks=187 |
| `stage2_ast` | 0 | 1.6 | parsed=179 routes=196 sdks=0 maps=0 |
| `stage2_ast` | 0 | 2.8 | parsed=1313 routes=372 sdks=0 maps=0 |
| `stage2_webcrack` | 0 | 43.4 | outputs=26 |
| `stage2_ast` | 0 | 3.2 | parsed=1333 routes=372 sdks=0 maps=0 |
| `stage2_trufflehog` | 0 | 2.8 | findings=12 |
| `stage2_chunks` | 0 | 80.9 | downloaded=1504 public_maps=1 |
| `stage3_httpx` | 2 | 0.4 | candidates=425 live200=0 |
