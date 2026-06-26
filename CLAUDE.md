# CLAUDE.md

## MCP servers

This project uses four MCP servers:

| Server | Scope | Purpose |
|---|---|---|
| `playwright` | local | Browser automation for testing UI changes |
| `context7` | user | Up-to-date library/framework documentation lookup |
| `sequential-thinking` | local | Structured step-by-step reasoning for complex tasks |
| `memory` | project | Persistent knowledge graph stored at `.claude/memory.json` |

Only `memory` (project scope) is checked into git, via `.mcp.json` — it's the only scope shared across the team. It will prompt for approval the first time you open this project with Claude Code.

`playwright`, `context7`, and `sequential-thinking` are local/user scoped and need to be registered once per machine:

```bash
claude mcp add playwright -- npx @playwright/mcp@latest
claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp
claude mcp add sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking
```
