# AI Leak Hunt Report: `platform.anthropic.com`

- **Target:** https://platform.anthropic.com/
- **Duration:** `2:04` (123.8s)
- **Chunks Analyzed:** 125 (`files_parsed=0`)

## Stage Timings

| Stage | Elapsed (s) |
|---|---:|
| Stage 1 (CDP + RSC) | 84.2 |
| Stage 2 (Chunks + AST) | 30.0 |
| Stage 3 (Active Prober) | 8.9 |
| Stage 4 (Rank & Save) | 0.0 |

## Tier 1 (ELITE) — Live Unauthenticated Feeds & Flag Replays

| Status | Source | URL |
|---:|---|---|
| 200 | `statuspage` | `https://status.anthropic.com/api/v2/components.json` |
| 200 | `cdp_xhr` | `https://api.hcaptcha.com/checksiteconfig?v=b6b44e85cc1eb53531ef9ca7730f920e5af63307&host=platform.claude.com&sitekey=963269a8-e87c-4680-8486-015a90141f80&sc=1&swa=1&spst=1` |
| 200 | `cdp_xhr` | `https://api.hcaptcha.com/checksiteconfig?v=b6b44e85cc1eb53531ef9ca7730f920e5af63307&host=platform.claude.com&sitekey=f1b21a9c-9100-4022-a928-8d5c29de2e6a&sc=1&swa=1&spst=1` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/manifest.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-0.b4a308d5b6d44737.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-1.7a1409c555203ac0.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-10.f0863fa846afbc7b.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-4.067f2b857be3a01b.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-2.716c664b2ee11707.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-12.9596de60c5996efa.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-6.150db9c970c93f2d.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-3.139bd96107ebec71.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-5.8ae66128edd8a8b5.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-7.860efa9648d542bc.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-8.4f6055b50fded4b1.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-11.2eadf08f33427994.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-13.5ab9719af6b0dd46.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-14.49c1060ef8cb53a9.json` |
| 200 | `cdp_xhr` | `https://platform.claude.com/docs/search-data/en/pages-15.ddfe84ab5cfc4a48.json` |
| 200 | `probe` | `https://platform.anthropic.com/manifest.json` |

## Inside the 200 JSONs (models / flags / pricing / config)

- `https://platform.claude.com/docs/search-data/en/manifest.json` — pricing/tier: `about-claude/api-credits-for-subscribers=0.732`, `about-claude/models/optimizing-for-cost-and-intelligence=0.645`, `api/rate-limits=1.745`, `api/service-tiers=0.924`, `build-with-claude/fallback-credit=1.191`; config: bucketUrls, managed-agents/self-hosted/differences, managed-agents/self-hosted, managed-agents/self-hosted/quickstart, api/versioning, manage-claude/inference-hooks-endpoint, about-claude/models/model-ids-and-versions, api/supported-regions
- `https://platform.claude.com/docs/search-data/en/pages-0.b4a308d5b6d44737.json` — models: `resources/overview`, `release-notes/system-prompts/claude-haiku-5-5`, `models/sonnet-5-5/whats-new-sonnet-5-5`, `models/mythos-5/overview`, `models/haiku-5-5/migration-guide`, `managed-agents/migration`, `manage-claude/user-profiles/attribute-requests`, `manage-claude/user-profiles`, `manage-claude/enterprise-admin-api-key-scopes`, `manage-claude/compliance-security-posture/results-reference`, `manage-claude/cmek-google-cloud-kms`, `manage-claude/cmek-data-retention`, `manage-claude/cmek-aws-kms`, `manage-claude/api-and-data-retention`, `cli-sdks-libraries/middleware`
- `https://platform.claude.com/docs/search-data/en/pages-1.7a1409c555203ac0.json` — models: `release-notes/system-prompts/claude-sonnet-3-7`, `release-notes/system-prompts/claude-opus-4-8`, `release-notes/system-prompts/claude-fable-5-2`, `models/sonnet-5-5/migration-guide`, `models/sonnet-4-6/overview`, `claude-sonnet-4-6`, `managed-agents/vaults`, `managed-agents/sessions`, `managed-agents/self-hosted/differences`, `managed-agents/reference`, `managed-agents/quickstart`, `manage-claude/wif-admin-api`, `manage-claude/plugins-api`, `manage-claude/inference-hooks-configuration`, `manage-claude/enterprise-frontier-safeguards/safety-cases-api`
- `https://platform.claude.com/docs/search-data/en/pages-10.f0863fa846afbc7b.json` — models: `models/opus-4-5/overview`, `claude-opus-4-5`, `models/haiku-5-5/whats-new-haiku-5-5`, `models/fable-5/overview`, `claude-fable-5`, `managed-agents/self-hosted-sandboxes-workers`, `managed-agents/self-hosted-sandboxes-custom-tools`, `managed-agents/scheduled-deployments`, `managed-agents/multiagent-orchestration`, `managed-agents/mcp-connector`, `managed-agents/environments`, `managed-agents/choosing-an-environment`, `manage-claude/spend-limits-api`, `manage-claude/oauth-apps/linked-billing/manage-customers`, `manage-claude/oauth-apps/linked-billing/link-and-bill-a-customer`
- `https://platform.claude.com/docs/search-data/en/pages-4.067f2b857be3a01b.json` — models: `release-notes/overview`, `models/opus-5-5/whats-new-opus-5-5`, `managed-agents/session-threads`, `managed-agents/session-observability`, `manage-claude/workload-identity-federation`, `manage-claude/rate-limits-api`, `manage-claude/oauth-apps/overview`, `manage-claude/inference-hooks-endpoint`, `manage-claude/compliance-integration-patterns`, `manage-claude/cmek`, `build-with-claude/vision`, `build-with-claude/thinking`, `build-with-claude/prompt-engineering/prompting-claude-sonnet-5`, `build-with-claude/claude-on-amazon-bedrock-legacy`, `api/versioning`
- `https://platform.claude.com/docs/search-data/en/pages-2.716c664b2ee11707.json` — models: `release-notes/system-prompts/overview`, `release-notes/system-prompts/claude-sonnet-4-5`, `release-notes/system-prompts/claude-opus-4-5`, `managed-agents/webhooks`, `managed-agents/self-hosted/quickstart`, `managed-agents/self-hosted`, `managed-agents/secure-deployment-risks`, `managed-agents/budgets`, `manage-claude/wif-reference`, `manage-claude/inference-hooks`, `manage-claude/enterprise-frontier-safeguards/setup-claude-models-on-google-cloud-anthropic-managed`, `manage-claude/compliance-api`, `manage-claude/cmek-coverage-claude-platform`, `manage-claude/cmek-coverage-claude-enterprise`, `manage-claude/claude-tag-api`
- `https://platform.claude.com/docs/search-data/en/pages-12.9596de60c5996efa.json` — models: `release-notes/system-prompts/claude-sonnet-4`, `release-notes/system-prompts/claude-opus-4-7`, `release-notes/system-prompts/claude-opus-4`, `models/opus-4-7/overview`, `claude-opus-4-7`, `models/haiku-5-5/overview`, `claude-haiku-5-5`, `managed-agents/self-hosted/console`, `managed-agents/self-hosted-sandboxes-reference`, `managed-agents/events-and-streaming`, `managed-agents/dreams`, `manage-claude/opentelemetry/api`, `manage-claude/enterprise-frontier-safeguards/flagged-cases`, `manage-claude/cmek-how-it-works`, `get-api-key`
- `https://platform.claude.com/docs/search-data/en/pages-6.150db9c970c93f2d.json` — models: `release-notes/system-prompts/claude-opus-4-1`, `models/mythos-5-1/overview`, `managed-agents/skills`, `managed-agents/self-hosted-data-and-access`, `manage-claude/workspaces`, `manage-claude/user-profiles/how-user-profiles-work`, `manage-claude/oauth-apps/linked-billing/errors`, `manage-claude/enterprise-frontier-safeguards/faq`, `manage-claude/compliance-security-posture/send-events`, `manage-claude/compliance-security-posture/ocsf-mapping`, `manage-claude/compliance-faq`, `manage-claude/admin-api`, `cli-sdks-libraries/sdks/java`, `claude_api_primer`, `build-with-claude/thinking-steering-and-cost`
- `https://platform.claude.com/docs/search-data/en/pages-3.139bd96107ebec71.json` — models: `models/sonnet-5-5/overview`, `claude-sonnet-5-5`, `models/opus-4-8/overview`, `claude-opus-4-8`, `managed-agents/github`, `managed-agents/define-outcomes`, `managed-agents/cloud-sandboxes-reference`, `manage-claude/opentelemetry`, `manage-claude/enterprise-frontier-safeguards/setup-console`, `manage-claude/enterprise-frontier-safeguards/external-storage-manage`, `manage-claude/compliance-org-data`, `manage-claude/compliance-api-access`, `manage-claude/administering-claude`, `cli-sdks-libraries/overview`, `build-with-claude/files`
- `https://platform.claude.com/docs/search-data/en/pages-5.8ae66128edd8a8b5.json` — models: `test-and-evaluate/strengthen-guardrails/reduce-latency`, `models/sonnet-5/overview`, `claude-sonnet-5`, `models/mythos-5-2/overview`, `managed-agents/self-hosted/upgrade`, `managed-agents/agent-setup`, `manage-claude/user-management`, `manage-claude/enterprise-frontier-safeguards/overview`, `manage-claude/compliance-security-posture/overview`, `manage-claude/compliance-security-posture/detect-changes`, `manage-claude/compliance-security-posture/check-events-against-results`, `manage-claude/cmek-azure-key-vault`, `cli-sdks-libraries/cli/sessions-connect`, `build-with-claude/claude-models-on-google-cloud/google-managed`, `api/rate-limits`
- `https://platform.claude.com/docs/search-data/en/pages-7.860efa9648d542bc.json` — models: `managed-agents/secure-deployment`, `managed-agents/amazon-bedrock`, `manage-claude/wif-providers/aws`, `manage-claude/oauth-apps/linked-billing/test-and-publish`, `manage-claude/enterprise-frontier-safeguards/setup-google-cloud-agent-platform`, `manage-claude/compliance-security-posture/roles`, `manage-claude/cmek-key-lifecycle`, `manage-claude/cmek-admin-api`, `build-with-claude/skills-guide`, `build-with-claude/preserved-thinking`, `build-with-claude/overview`, `build-with-claude/message-threads`, `api/errors`, `agents-and-tools/tool-use/text-editor-tool`
- `https://platform.claude.com/docs/search-data/en/pages-8.4f6055b50fded4b1.json` — models: `release-notes/system-prompts/claude-haiku-3`, `release-notes/system-prompts/claude-fable-5-1`, `models/fable-5-1/overview`, `claude-fable-5-1`, `managed-agents/tools-web-restrictions`, `managed-agents/self-hosted/inference-provider`, `managed-agents/self-hosted/call-the-api`, `managed-agents/self-hosted-sandboxes-memory`, `managed-agents/self-hosted-sandboxes`, `managed-agents/secure-deployment-monitoring`, `managed-agents/permission-policies`, `managed-agents/event-deltas`, `manage-claude/wif-providers/gcp`, `manage-claude/organization-webhooks`, `manage-claude/opentelemetry/sdk`
- `https://platform.claude.com/docs/search-data/en/pages-11.2eadf08f33427994.json` — models: `test-and-evaluate/strengthen-guardrails/reduce-hallucinations`, `test-and-evaluate/strengthen-guardrails/handle-streaming-refusals`, `release-notes/system-prompts/claude-sonnet-3-5`, `models/opus-5-5/overview`, `claude-opus-5-5`, `models/fable-5-2/overview`, `claude-fable-5-2`, `managed-agents/self-hosted/kubernetes`, `managed-agents/self-hosted/configuration-reference`, `managed-agents/self-hosted-sandboxes-per-session`, `managed-agents/files`, `manage-claude/wif-providers/github-actions`, `manage-claude/user-profiles/platforms`, `manage-claude/user-profiles/manage-profiles`, `manage-claude/oauth-apps/linked-billing/what-your-customers-see`
- `https://platform.claude.com/docs/search-data/en/pages-13.5ab9719af6b0dd46.json` — models: `models/opus-5/overview`, `claude-opus-5`, `models/haiku-4-5/overview`, `claude-haiku-4-5`, `managed-agents/session-operations`, `managed-agents/self-hosted/agent-identity`, `managed-agents/self-hosted-sandboxes-operations`, `managed-agents/onboarding`, `manage-claude/user-profiles-verification-portal`, `manage-claude/ip-allowlist`, `manage-claude/enterprise-frontier-safeguards/setup-amazon-bedrock`, `manage-claude/enterprise-frontier-safeguards/customer-managed-keys`, `manage-claude/compliance-security-posture/refused-saves`, `manage-claude/cmek-aws-kms-workspaces`, `cli-sdks-libraries/sdks/typescript`
- `https://platform.claude.com/docs/search-data/en/pages-14.49c1060ef8cb53a9.json` — models: `release-notes/system-prompts/claude-haiku-3-5`, `release-notes/system-prompts/claude-fable-5`, `models/fable-5-2/whats-new-fable-5-2`, `managed-agents/workflow-runs`, `manage-claude/wif-providers/kubernetes`, `manage-claude/usage-cost-api`, `manage-claude/oauth-apps/endpoints-and-parameters`, `manage-claude/enterprise-frontier-safeguards/setup-claude-platform-on-aws`, `manage-claude/enterprise-frontier-safeguards/customer-owned-storage`, `manage-claude/compliance-content-data`, `home`, `cli-sdks-libraries/sdks/ruby`, `build-with-claude/prompt-engineering/claude-prompting-best-practices`, `build-with-claude/context-editing`, `agents-and-tools/tool-use/troubleshooting-tool-use`
- `https://platform.claude.com/docs/search-data/en/pages-15.ddfe84ab5cfc4a48.json` — models: `release-notes/system-prompts/claude-sonnet-5`, `release-notes/system-prompts/claude-sonnet-4-6`, `release-notes/system-prompts/claude-opus-5`, `release-notes/system-prompts/claude-opus-4-6`, `release-notes/system-prompts/claude-haiku-4-5`, `models/overview`, `managed-agents/tools`, `managed-agents/overview`, `managed-agents/memory`, `manage-claude/wif-providers/spiffe`, `manage-claude/wif-providers/okta`, `manage-claude/usage-cost-analytics-api`, `manage-claude/oauth-apps/linked-billing/set-up-your-app`, `manage-claude/compliance-security-posture/events-reference`, `manage-claude/cmek-claude-platform-on-aws`
- `https://platform.anthropic.com/manifest.json` — config: start_url

- **Agent handoff:** `agent_context.json` (1168203 bytes) + `top_chunks/` (20 chunks)

## Tier 2 (HIGH) — AST Maps, Sourcemaps & Auth-Gated Routes


### Deep-Dig Tool Outputs

- Katana crawl candidates: `301` URLs (`katana_urls.txt`)
- TruffleHog offline scan (3 findings, redacted; detectors: Privacy)
- httpx live-200 verified: `112` URLs (`httpx.jsonl`)
- Feroxbuster unlinked-path hits (200): `33` (`ferox_words.txt` mined+curated)
- Subdomain brute/alterx new: brute=`13` alterx=`0` (dnsx-resolved pool in `subdomains_all.txt`)
- Provenance/raw graph: `142` entries (`chunk_manifest.jsonl`, `raw_responses/` in artifact)

### Auth-Gated Internal Routes (`401`/`403`/`405`)

| Status | URL |
|---:|---|
| 403 | `https://investor.anthropic.com/%5C` |

## Tool Status

| Stage/Tool | Exit | Duration (s) | Detail |
|---|---:|---:|---|
| `stage1_static_rsc` | 0 | 1.0 | chunks=47 rsc=0 |
| `stage1_cdp` | 0 | 16.1 | scripts=48 xhr_json=24 |
| `stage1_bruteforce` | 0 | 7.6 | new=13 |
| `stage1_alterx` | 0 | 0.8 | candidates=0 |
| `stage1_subdomains` | 0 | 27.5 | degraded(rc=124 subfinder timeout): 13 found -> 13 live |
| `stage1_katana` | 0 | 56.7 | urls=301 (std=287 headless=14) chunks=137 |
| `stage2_ast` | 0 | 0.4 | degraded(rc=2 acorn missing): parsed=0 |
| `stage2_webcrack` | 0 | 0.0 | webcrack missing (optional) |
| `stage2_trufflehog` | 0 | 2.0 | findings=3 |
| `stage2_gitleaks` | 0 | 0.8 | findings=0 (rc=0) |
| `stage2_retire` | 0 | 0.0 | retire missing (optional) |
| `stage2_schemafinder` | 0 | 3.6 | files_with_ops=0 (rc=0) |
| `stage2_osv` | 0 | 0.0 | no lockfiles in recovered sources, skipped |
| `stage2_chunks` | 0 | 30.0 | downloaded=125 public_maps=0 |
| `stage3_httpx` | 0 | 3.2 | candidates=175 live200=112 |
| `stage3_nuclei` | 0 | 0.4 | targets=4 findings=0 (rc=0) |
| `stage3_feroxbuster` | 0 | 3.2 | targets=2 found200=33 |
