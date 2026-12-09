# Hunt Results

Generated: 2026-12-09T17:35:39Z

Open a target's **REPORT.md** for the human summary or **ai_feed.json** for compact LLM-ready leads.

| Target | Duration | Report | AI Feed | Accessible 200 | Exists/Blocked | Subdomains | JS Endpoints | Secrets/Flags | AI Leads | Nuclei | Routes |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `antigravity.google` | 1:39 | [REPORT.md](antigravity.google/REPORT.md) | - | 9 | 1 | 0 | 5 | 0/0 | 9 | 0 | 513 |
| `chatgpt.com` | 2:46 | [REPORT.md](chatgpt.com/REPORT.md) | - | 9 | 12 | 60 | 7 | 0/0 | 9 | 0 | 868 |
| `claude.ai` | 0:59 | [REPORT.md](claude.ai/REPORT.md) | - | 10 | 0 | 0 | 4 | 0/0 | 10 | 0 | 18 |
| `devin.ai` | 2:50 | [REPORT.md](devin.ai/REPORT.md) | - | 13 | 21 | 19 | 7 | 0/0 | 13 | 0 | 1062 |
| `higgsfield.ai` | 4:46 | [REPORT.md](higgsfield.ai/REPORT.md) | - | 25 | 2 | 0 | 35 | 1/1 | 31 | 0 | 3207 |
| `openai.com` | 1:38 | [REPORT.md](openai.com/REPORT.md) | - | 9 | 3 | 0 | 13 | 0/1 | 9 | 0 | 76 |
| `www.anthropic.com` | 3:01 | [REPORT.md](www.anthropic.com/REPORT.md) | - | 3 | 2 | 62 | 3 | 0/0 | 3 | 0 | 701 |
| `www.perplexity.ai` | 2:21 | [REPORT.md](www.perplexity.ai/REPORT.md) | - | 86 | 132 | 145 | 372 | 0/0 | 86 | 0 | 336 |

- **Duration** = wall-clock time (`min:sec`, capped at `<= 12:00`).
- **AI Feed** = deduplicated, ranked intelligence JSON (`ai_feed.json`) for LLM analysis.
- **Secrets/Flags** = secret candidates (`titus` + `trufflehog` + `jsluice` + `xnLinkFinder`) / feature flags & role guards (`Jscope`).
- **AI Leads** = `/v1alpha`, `/v1beta`, `/api/`, `graphql`, `llms.txt`, `openapi`, `$discovery`, model/config routes.
- **Accessible 200** = confirmed live routes; **Exists/Blocked** = `301/302/401/403/405`.
