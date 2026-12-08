# Hunt Results

Generated: 2026-12-08T09:02:47Z

Open a target's **REPORT.md** for the human summary or **ai_feed.json** for compact LLM-ready leads.

| Target | Duration | Report | AI Feed | Accessible 200 | Exists/Blocked | Subdomains | JS Endpoints | Secrets/Flags | AI Leads | Nuclei | Routes |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `antigravity.google` | 0:46 | [REPORT.md](antigravity.google/REPORT.md) | - | 2 | 1 | 1 | 6 | 0/0 | 2 | 0 | 222 |
| `chatgpt.com` | 0:35 | [REPORT.md](chatgpt.com/REPORT.md) | - | 0 | 143 | 59 | 0 | 0/0 | 0 | 0 | 150 |
| `claude.ai` | 0:37 | [REPORT.md](claude.ai/REPORT.md) | - | 1 | 8 | 15 | 0 | 0/0 | 1 | 0 | 14 |
| `higgsfield.ai` | 2:35 | [REPORT.md](higgsfield.ai/REPORT.md) | - | 35 | 0 | 0 | 58 | 1/1 | 50 | 0 | 1119 |
| `openai.com` | 0:55 | [REPORT.md](openai.com/REPORT.md) | - | 2 | 2 | 370 | 0 | 0/0 | 2 | 0 | 48 |

- **Duration** = wall-clock time (`min:sec`, capped at `<= 12:00`).
- **AI Feed** = deduplicated, ranked intelligence JSON (`ai_feed.json`) for LLM analysis.
- **Secrets/Flags** = secret candidates (`titus` + `trufflehog` + `jsluice` + `xnLinkFinder`) / feature flags & role guards (`Jscope`).
- **AI Leads** = `/v1alpha`, `/v1beta`, `/api/`, `graphql`, `llms.txt`, `openapi`, `$discovery`, model/config routes.
- **Accessible 200** = confirmed live routes; **Exists/Blocked** = `301/302/401/403/405`.
