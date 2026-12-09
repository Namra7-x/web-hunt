# AI Leak Hunt Report: `www.volcengine.com`

- **Target:** https://www.volcengine.com/
- **Duration:** `0:41` (41.3s)
- **Chunks Analyzed:** 28 (`files_parsed=28`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 31.8 |
| Stage 2 (Chunks + AST) | 1.7 |
| Stage 3 (Active Prober) | 7.7 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `cdp_xhr` | `https://res.gcloudcache.com/volc-fe/www-arch/btminfo/volcengine_www.other.json` |
| 200 | `cdp_xhr` | `https://www.volcengine.com/api/gmp/getGmpResourceSlotConfig` |
| 200 | `cdp_xhr` | `https://www.volcengine.com/api/bee/getJson?key=appbarData-2026` |
| 200 | `cdp_xhr` | `https://www.volcengine.com/api/bee/getJson?key=silentBindConfig` |
| 200 | `cdp_xhr` | `https://www.volcengine.com/api/bee/getJson?key=footerConfig` |
| 200 | `cdp_xhr` | `https://www.volcengine.com/api/bee/getJson?key=sideMenuConfig` |
| 200 | `cdp_xhr` | `https://res.gcloudcache.com/volc-fe/volc_intelligent/search_bar/mf/search-bar-manifest.1.0.0.83.json` |
| 200 | `cdp_xhr` | `https://www.volcengine.com/api/bee/getJson?key=loginModalConfig` |
| 200 | `cdp_xhr` | `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volcengine_volcf&store=1` |
| 200 | `cdp_xhr` | `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volc_fe_portal&store=1` |
| 200 | `cdp_xhr` | `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volc_fe_portal_global_comps&store=1` |
| 200 | `cdp_xhr` | `https://www.volcengine.com/api/search/openHotWord?Pos=searchBar&Caller=volcengine` |
| 200 | `cdp_xhr` | `https://www.volcengine.com/api/search/hotCard?Pos=searchBar&Caller=volcengine` |
| 200 | `cdp_xhr` | `https://mcs.volceapplog.com/webid` |
| 200 | `cdp_xhr` | `https://www.volcengine.com/api/bee/getJson?key=market_resource` |
| 200 | `cdp_xhr` | `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volc_fe_portal_intelligent_assistant&store=1` |
| 200 | `cdp_xhr` | `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volc_fe_portal_search&store=1` |
| 200 | `cdp_xhr` | `https://mcs.volceapplog.com/list` |
| 200 | `cdp_xhr` | `https://starling.zijieapi.com/check_and_get_text/c3fb04d0f6a511f09614797faa05767c/normal/finance?lang=zh,zh` |
| 200 | `cdp_xhr` | `https://abtestvm.bytedance.com/service/2/abtest_config/` |
| 200 | `cdp_xhr` | `https://api.feelgood.cn/athena/survey/platform/action/report/` |
| 200 | `cdp_xhr` | `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volc_console&store=1` |
| 200 | `cdp_xhr` | `https://vecopilot.volcengine.com/api/intelligent-assistant/v2/config` |
| 200 | `cdp_xhr` | `https://mcs.snssdk.com/webid` |
| 200 | `cdp_xhr` | `https://vecopilot.volcengine.com/api/intelligent-assistant/vcopilot/GetOpeningRecommend` |
| 200 | `cdp_xhr` | `https://mcs.snssdk.com/list` |
| 200 | `probe` | `https://www.volcengine.com/api/search/openHotWord?Caller=volcengine&Pos=searchBar` |
| 200 | `probe` | `https://www.volcengine.com/api/search/hotCard?Caller=volcengine&Pos=searchBar` |
| 200 | `probe` | `https://www.volcengine.com/sitemap/article/index.xml` |
| 200 | `probe` | `https://www.volcengine.com/sitemap/volcengine/index.xml` |
| 200 | `probe` | `https://docs.volcengine.com/sitemap/docs/index.xml` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://www.volcengine.com/api/gmp/getGmpResourceSlotConfig` — config: Region
- `https://www.volcengine.com/api/bee/getJson?key=appbarData-2026` — models: `更多`, `定价`, `解决方案`, `产品`, `大模型`, `优惠活动`; config: enabled, Region
- `https://www.volcengine.com/api/bee/getJson?key=silentBindConfig` — config: Region
- `https://www.volcengine.com/api/bee/getJson?key=footerConfig` — models: `北京市海淀区北三环西路甲18号院大钟寺广场1号楼`, `400-034-7888`, `marketing@volcengine.com`, `service@volcengine.com`, `举报平台`, `廉洁舞弊举报`, `建议与反馈`, `服务咨询`, `备案服务`, `大消费`, `智慧文旅`, `传媒行业`, `医疗健康行业`, `文娱行业`, `金融行业`; pricing/tier: `strategy=lodash_set`; config: iconURL, Region
- `https://www.volcengine.com/api/bee/getJson?key=sideMenuConfig` — pricing/tier: `strategy=lodash_set`; config: clickURL, clickURLUTM, Region
- `https://res.gcloudcache.com/volc-fe/volc_intelligent/search_bar/mf/search-bar-manifest.1.0.0.83.json` — config: version, requiredVersion, pluginVersion, region, buildVersion
- `https://www.volcengine.com/api/bee/getJson?key=loginModalConfig` — config: Region
- `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volcengine_volcf&store=1` — pricing/tier: `quota_rate=1`, `sample_rate=1`, `sample_rate=0.01`, `sample_rate=0`, `sample_rate=0.1`; config: url
- `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volc_fe_portal&store=1` — pricing/tier: `quota_rate=1`, `sample_rate=1`, `sample_rate=0.01`, `sample_rate=0.1`, `sample_rate=0`; config: url
- `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volc_fe_portal_global_comps&store=1` — pricing/tier: `quota_rate=1`, `sample_rate=1`, `sample_rate=0.01`, `sample_rate=0.1`; config: url
- `https://www.volcengine.com/api/search/openHotWord?Pos=searchBar&Caller=volcengine` — pricing/tier: `Limit=4`; config: DocURL, URL, Region
- `https://www.volcengine.com/api/search/hotCard?Pos=searchBar&Caller=volcengine` — flags: `flag=订阅 [Agent/Coding Plan]`; config: Region
- `https://www.volcengine.com/api/bee/getJson?key=market_resource` — config: Region
- `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volc_fe_portal_intelligent_assistant&store=1` — pricing/tier: `quota_rate=1`, `sample_rate=1`, `sample_rate=0.01`, `sample_rate=0.1364`, `sample_rate=0.1`, `sample_rate=0.003172`, `sample_rate=0`; config: url
- `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volc_fe_portal_search&store=1` — pricing/tier: `quota_rate=1`, `sample_rate=1`, `sample_rate=0.01`, `sample_rate=0.1`, `sample_rate=0`; config: url
- `https://starling.zijieapi.com/check_and_get_text/c3fb04d0f6a511f09614797faa05767c/normal/finance?lang=zh,zh` — pricing/tier: `committed_purchase_duration_explanation=承诺购买时长用于匹配节省计划的折扣档位。若升配后到期时间不变，则按订单剩余时长向`, `cost_adjustment=费用调整`, `estimated_cost=预估费用`, `estimated_cost_chinese_colon=预估费用：`, `estimated_cost_colon=预估费用:`; config: Version
- `https://mon.zijieapi.com/monitor_web/settings/browser-settings?bid=volc_console&store=1` — pricing/tier: `quota_rate=1`, `sample_rate=1`, `sample_rate=0.1`, `sample_rate=0.0001`, `sample_rate=0`, `sample_rate=0.8`; config: url
- `https://vecopilot.volcengine.com/api/intelligent-assistant/v2/config` — config: allow_text_selection_urls, allow_actively_recommend_questions_urls, excluded_proactive_recommend_questions_urls, allow_page_error_recommend_urls, excluded_text_selection_urls, allow_utm_urls, frontier_url_gray, enabled, enabled_urls, enabledIntranet
- `https://vecopilot.volcengine.com/api/intelligent-assistant/vcopilot/GetOpeningRecommend` — config: Region
- `https://www.volcengine.com/api/search/openHotWord?Caller=volcengine&Pos=searchBar` — pricing/tier: `Limit=4`; config: DocURL, URL, Region
- `https://www.volcengine.com/api/search/hotCard?Caller=volcengine&Pos=searchBar` — flags: `flag=订阅 [Agent/Coding Plan]`; config: Region

- **Agent handoff:** `agent_context.json` (202606 bytes) + `top_chunks/` (1 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 401 | `https://www.volcengine.com/signin/status/identity` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 5.6 | chunks=0 rsc=0 |
| `stage1_subdomains` | 0 | 12.5 | 112 found -> 57 live |
| `stage1_cdp` | 0 | 15.7 | scripts=1 xhr_json=26 |
| `stage1_camoufox` | 0 | 16.1 | mode=camoufox scripts=1 xhr_json=45 |
| `stage2_ast` | 0 | 0.4 | parsed=28 routes=0 sdks=0 maps=0 |
| `stage2_chunks` | 0 | 1.7 | downloaded=28 public_maps=0 |
