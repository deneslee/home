# 08 Package-scoped agent tooling

Status: resolved
Type: task
Blocked by: 03, 05

- Convex skills in `packages/convex/.claude/skills/`; Mantine skills/MCP config with `packages/ui` (user may supply custom Mantine MCP).
- Verify subagent frontmatter can declare its own MCP servers; if so, put heavy MCPs (e.g. Convex) behind a subagent rather than project-wide `.mcp.json`.
- Research order in research skill/instructions: Context7, then `gh`, then Exa.
- Smoke test: fresh session in each package discovers its scoped skills.

Done: smoke test result recorded under `## Comments`.

## Comments

- Claude Code 2.1.332 startup reported `convex-docs`, `convex-expert`, `convex-reviewer`, `convex-test` and `convex-inspector` from the Convex package. From the UI package it reported `mantine-form` and `mantine-reference`. Each session omitted the other package's scoped entries.
- Keep skills in package `.agents/skills` directories and use the link script to create Claude's local links. For a fresh Windows worktree, a headless session started directly from the Convex package discovered the agent but had no skill links before installation. Root `pnpm install` runs the same offline link script before the first package session.
- Skill sources are [Convex 603f492](https://github.com/convex/agent-skills/tree/603f4920e15334e26614dcdca44816a4007ee255/skills), [Mantine 607846d](https://github.com/mantinedev/skills/tree/607846dbc328b6ddc85106d8aad3c080f9f57a1d/skills), [Modern Web Guidance 2b4aa13](https://github.com/GoogleChrome/modern-web-guidance/tree/2b4aa13a72dd47cd135b06ce5abfccd92e19b24f/skills/modern-web-guidance) and the lockfile versions of TanStack React Start, React Router and Router Core. The Modern Web Guidance skill retrieves guide content on demand.
- Claude supports [inline subagent MCP servers](https://code.claude.com/docs/en/sub-agents#scope-mcp-servers-to-a-subagent). Its trust prompt applies to the folder that owns each agent. The Convex inspector uses the installed CLI for local development and disables data mutations and environment-variable tools.

## Answer

Verified in `6dd914b`. Clean frozen install linked the skills. Fresh Claude sessions found the expected scoped skills and agents.
