# Hunt Results

Generated: 2026-12-10T14:05:01Z

Open a target's **REPORT.md** for the human summary or **ai_feed.json** for compact LLM-ready leads.

| Target | Duration | Report | AI Feed | Accessible 200 | Exists/Blocked | Subdomains | JS Endpoints | Secrets/Flags | AI Leads | Nuclei | Routes |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `ai.google` | 2:53 | [REPORT.md](ai.google/REPORT.md) | - | 2 | 0 | 2 | 0 | 0/0 | 2 | 0 | 180 |
| `aistudio.google.com` | 3:12 | [REPORT.md](aistudio.google.com/REPORT.md) | - | 3 | 3 | 3 | 0 | 0/0 | 3 | 0 | 271 |
| `antigravity.google` | 2:51 | [REPORT.md](antigravity.google/REPORT.md) | - | 10 | 1 | 3 | 6 | 0/0 | 11 | 0 | 649 |
| `chatgpt.com` | 4:56 | [REPORT.md](chatgpt.com/REPORT.md) | - | 12 | 15 | 61 | 2 | 0/0 | 12 | 0 | 1175 |
| `claude.ai` | 1:02 | [REPORT.md](claude.ai/REPORT.md) | - | 10 | 0 | 7 | 4 | 0/0 | 10 | 0 | 26 |
| `claude.com` | 3:03 | [REPORT.md](claude.com/REPORT.md) | - | 11 | 1 | 11 | 0 | 0/0 | 11 | 0 | 1363 |
| `code.claude.com` | 7:13 | [REPORT.md](code.claude.com/REPORT.md) | - | 18 | 1 | 54 | 0 | 0/0 | 18 | 0 | 3133 |
| `console.anthropic.com` | 2:19 | [REPORT.md](console.anthropic.com/REPORT.md) | - | 20 | 1 | 58 | 0 | 0/0 | 20 | 0 | 333 |
| `deepmind.google` | 3:03 | [REPORT.md](deepmind.google/REPORT.md) | - | 2 | 0 | 2 | 0 | 0/0 | 2 | 0 | 485 |
| `developers.openai.com` | 2:45 | [REPORT.md](developers.openai.com/REPORT.md) | - | 134 | 2 | 17 | 0 | 0/0 | 134 | 0 | 899 |
| `devin.ai` | 4:39 | [REPORT.md](devin.ai/REPORT.md) | - | 10 | 1 | 10 | 7 | 0/0 | 10 | 0 | 1028 |
| `gemini.google.com` | 3:55 | [REPORT.md](gemini.google.com/REPORT.md) | - | 4 | 103 | 1 | 0 | 0/0 | 4 | 0 | 607 |
| `higgsfield.ai` | 5:19 | [REPORT.md](higgsfield.ai/REPORT.md) | - | 33 | 17 | 18 | 39 | 1/1 | 36 | 0 | 3984 |
| `labs.google` | 1:14 | [REPORT.md](labs.google/REPORT.md) | - | 6 | 0 | 1 | 0 | 0/0 | 6 | 0 | 143 |
| `openai.com` | 2:50 | [REPORT.md](openai.com/REPORT.md) | - | 10 | 3 | 19 | 15 | 0/1 | 10 | 0 | 525 |
| `platform.anthropic.com` | 2:04 | [REPORT.md](platform.anthropic.com/REPORT.md) | - | 20 | 1 | 13 | 0 | 0/0 | 20 | 0 | 175 |
| `platform.openai.com` | 2:08 | [REPORT.md](platform.openai.com/REPORT.md) | - | 12 | 0 | 158 | 0 | 0/0 | 12 | 0 | 1024 |
| `www.anthropic.com` | 3:31 | [REPORT.md](www.anthropic.com/REPORT.md) | - | 4 | 1 | 92 | 3 | 0/0 | 4 | 0 | 769 |
| `www.perplexity.ai` | 1:58 | [REPORT.md](www.perplexity.ai/REPORT.md) | - | 75 | 102 | 19 | 297 | 0/0 | 75 | 0 | 222 |

- **Duration** = wall-clock time (`min:sec`, capped at `<= 12:00`).
- **AI Feed** = deduplicated, ranked intelligence JSON (`ai_feed.json`) for LLM analysis.
- **Secrets/Flags** = secret candidates (`titus` + `trufflehog` + `jsluice` + `xnLinkFinder`) / feature flags & role guards (`Jscope`).
- **AI Leads** = `/v1alpha`, `/v1beta`, `/api/`, `graphql`, `llms.txt`, `openapi`, `$discovery`, model/config routes.
- **Accessible 200** = confirmed live routes; **Exists/Blocked** = `301/302/401/403/405`.
