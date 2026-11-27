# 08 Package-scoped agent tooling

Status: needs-triage
Type: task
Blocked by: 03, 05

Skills and subagents are installed by 01 (web), 03 (Convex), 05 (Mantine), 07 (CI); this ticket verifies them.
- Verify subagent frontmatter can declare its own MCP servers; if so, put heavy MCPs (e.g. Convex) behind a subagent rather than project-wide `.mcp.json`.
- Research order in research skill/instructions: Context7, then DeepWiki/`gh`, then Exa.
- Smoke test: fresh session in each package discovers its scoped skills; each subagent reaches its MCP.

Done: smoke test result recorded under `## Comments`.
