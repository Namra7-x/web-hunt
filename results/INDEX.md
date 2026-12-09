# Hunt Results

Generated: 2026-12-09T15:57:20Z

Open a target's **REPORT.md** for the human summary or **ai_feed.json** for compact LLM-ready leads.

| Target | Duration | Report | AI Feed | Accessible 200 | Exists/Blocked | Subdomains | JS Endpoints | Secrets/Flags | AI Leads | Nuclei | Routes |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `aistudio.google.com` | 0:27 | [REPORT.md](aistudio.google.com/REPORT.md) | - | 2 | 1 | 1 | 0 | 0/0 | 2 | 0 | 22 |
| `antigravity.google` | 0:40 | [REPORT.md](antigravity.google/REPORT.md) | - | 3 | 1 | 0 | 5 | 0/0 | 3 | 0 | 225 |
| `api-docs.deepseek.com` | 1:44 | [REPORT.md](api-docs.deepseek.com/REPORT.md) | - | 1 | 0 | 50 | 23 | 0/0 | 1 | 0 | 95 |
| `arena.ai` | 0:31 | [REPORT.md](arena.ai/REPORT.md) | - | 7 | 0 | 27 | 0 | 0/0 | 9 | 0 | 139 |
| `artificialanalysis.ai` | 0:55 | [REPORT.md](artificialanalysis.ai/REPORT.md) | - | 10 | 4 | 0 | 10 | 1/1 | 10 | 0 | 443 |
| `chat.z.ai` | 0:43 | [REPORT.md](chat.z.ai/REPORT.md) | - | 8 | 1 | 0 | 6 | 0/0 | 8 | 0 | 9 |
| `chatgpt.com` | 0:59 | [REPORT.md](chatgpt.com/REPORT.md) | - | 6 | 3 | 57 | 2 | 0/0 | 6 | 0 | 90 |
| `claude.ai` | 0:31 | [REPORT.md](claude.ai/REPORT.md) | - | 10 | 0 | 12 | 4 | 0/0 | 10 | 0 | 18 |
| `cognition.com` | 0:21 | [REPORT.md](cognition.com/REPORT.md) | - | 6 | 0 | 1 | 1 | 0/0 | 6 | 0 | 150 |
| `cursor.com` | 0:35 | [REPORT.md](cursor.com/REPORT.md) | - | 11 | 5 | 0 | 0 | 0/0 | 11 | 0 | 221 |
| `deepmind.google` | 0:32 | [REPORT.md](deepmind.google/REPORT.md) | - | 3 | 0 | 2 | 0 | 0/0 | 3 | 0 | 400 |
| `deepseek.com` | 0:31 | [REPORT.md](deepseek.com/REPORT.md) | - | 4 | 0 | 50 | 0 | 0/0 | 4 | 0 | 56 |
| `devin.ai` | 0:31 | [REPORT.md](devin.ai/REPORT.md) | - | 1 | 0 | 26 | 5 | 0/0 | 1 | 0 | 443 |
| `docs.z.ai` | 0:25 | [REPORT.md](docs.z.ai/REPORT.md) | - | 5 | 0 | 20 | 0 | 0/0 | 5 | 0 | 85 |
| `epoch.ai` | 0:23 | [REPORT.md](epoch.ai/REPORT.md) | - | 2 | 0 | 15 | 1 | 0/0 | 2 | 0 | 12 |
| `fal.ai` | 0:47 | [REPORT.md](fal.ai/REPORT.md) | - | 5 | 14 | 10 | 254 | 1/1 | 5 | 0 | 551 |
| `flow.google.com` | 0:30 | [REPORT.md](flow.google.com/REPORT.md) | - | 2 | 0 | 0 | 0 | 0/0 | 2 | 0 | 3 |
| `higgsfield.ai` | 2:47 | [REPORT.md](higgsfield.ai/REPORT.md) | - | 30 | 2 | 0 | 4 | 1/1 | 30 | 0 | 1068 |
| `notebook.google.com` | 0:31 | [REPORT.md](notebook.google.com/REPORT.md) | - | 1 | 0 | 0 | 0 | 0/0 | 1 | 0 | 0 |
| `openai.com` | 0:53 | [REPORT.md](openai.com/REPORT.md) | - | 7 | 3 | 0 | 13 | 0/1 | 7 | 0 | 76 |
| `www.anthropic.com` | 0:39 | [REPORT.md](www.anthropic.com/REPORT.md) | - | 3 | 0 | 95 | 1 | 0/0 | 3 | 0 | 402 |
| `www.kimi.ai` | 4:34 | [REPORT.md](www.kimi.ai/REPORT.md) | - | 15 | 12 | 9 | 2 | 0/0 | 15 | 0 | 138 |
| `www.kimi.com` | 0:42 | [REPORT.md](www.kimi.com/REPORT.md) | - | 15 | 11 | 19 | 0 | 0/0 | 15 | 0 | 37 |
| `www.perplexity.ai` | 0:38 | [REPORT.md](www.perplexity.ai/REPORT.md) | - | 1 | 0 | 0 | 0 | 0/0 | 1 | 0 | 10 |
| `www.volcengine.com` | 0:41 | [REPORT.md](www.volcengine.com/REPORT.md) | - | 31 | 1 | 57 | 0 | 0/0 | 31 | 0 | 22 |

- **Duration** = wall-clock time (`min:sec`, capped at `<= 12:00`).
- **AI Feed** = deduplicated, ranked intelligence JSON (`ai_feed.json`) for LLM analysis.
- **Secrets/Flags** = secret candidates (`titus` + `trufflehog` + `jsluice` + `xnLinkFinder`) / feature flags & role guards (`Jscope`).
- **AI Leads** = `/v1alpha`, `/v1beta`, `/api/`, `graphql`, `llms.txt`, `openapi`, `$discovery`, model/config routes.
- **Accessible 200** = confirmed live routes; **Exists/Blocked** = `301/302/401/403/405`.
