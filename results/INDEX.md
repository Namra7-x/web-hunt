# Hunt Results

Generated: 2026-12-09T14:33:58Z

Open a target's **REPORT.md** for the human summary or **ai_feed.json** for compact LLM-ready leads.

| Target | Duration | Report | AI Feed | Accessible 200 | Exists/Blocked | Subdomains | JS Endpoints | Secrets/Flags | AI Leads | Nuclei | Routes |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `antigravity.google` | 0:40 | [REPORT.md](antigravity.google/REPORT.md) | - | 3 | 1 | 0 | 5 | 0/0 | 3 | 0 | 225 |
| `chatgpt.com` | 0:59 | [REPORT.md](chatgpt.com/REPORT.md) | - | 6 | 3 | 57 | 2 | 0/0 | 6 | 0 | 90 |
| `claude.ai` | 0:31 | [REPORT.md](claude.ai/REPORT.md) | - | 10 | 0 | 12 | 4 | 0/0 | 10 | 0 | 18 |
| `higgsfield.ai` | 2:47 | [REPORT.md](higgsfield.ai/REPORT.md) | - | 30 | 2 | 0 | 4 | 1/1 | 30 | 0 | 1068 |
| `openai.com` | 0:53 | [REPORT.md](openai.com/REPORT.md) | - | 7 | 3 | 0 | 13 | 0/1 | 7 | 0 | 76 |

- **Duration** = wall-clock time (`min:sec`, capped at `<= 12:00`).
- **AI Feed** = deduplicated, ranked intelligence JSON (`ai_feed.json`) for LLM analysis.
- **Secrets/Flags** = secret candidates (`titus` + `trufflehog` + `jsluice` + `xnLinkFinder`) / feature flags & role guards (`Jscope`).
- **AI Leads** = `/v1alpha`, `/v1beta`, `/api/`, `graphql`, `llms.txt`, `openapi`, `$discovery`, model/config routes.
- **Accessible 200** = confirmed live routes; **Exists/Blocked** = `301/302/401/403/405`.
