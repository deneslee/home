# 08 Package-scoped agent tooling

Status: needs-triage
Type: task
Blocked by: 03, 05

- Convex skills in `packages/convex/.claude/skills/`; Mantine skills/MCP config with `packages/ui` (user may supply custom Mantine MCP).
- Verify subagent frontmatter can declare its own MCP servers; if so, put heavy MCPs (e.g. Convex) behind a subagent rather than project-wide `.mcp.json`.
- Research order in research skill/instructions: Context7, then `gh`, then Exa.
- Smoke test: fresh session in each package discovers its scoped skills.

Done: smoke test result recorded under `## Comments`.
