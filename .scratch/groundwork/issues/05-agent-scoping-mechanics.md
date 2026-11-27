# Agent scoping mechanics

Type: research
Status: resolved

## Question

How can Claude Code (and AGENTS.md-compatible agents) scope skills, plugins and MCP servers so they load only when relevant? Verify from primary docs: user vs project vs directory-scoped skills (nested `.claude/skills` discovery, naming prefix); project plugin enablement (`enabledPlugins`, marketplaces); `.mcp.json` scope; subagent frontmatter `mcpServers`/`skills`/`tools`; nested `CLAUDE.md`/`AGENTS.md` loading; context cost of installed-but-unused skills/MCPs. Also: are `.claude/skills` copies or symlinks of `.agents/skills` here, and how does the `skills` CLI (`skills-lock.json`) manage them vs the plugin marketplace?

## Answer

Findings: branch `research/agent-scoping-mechanics` (d0e2d9f), file `docs/research/2026-11-27-agent-scoping-mechanics.md`.

- Load-on-relevance: nested `<dir>/.claude/skills` and subdir `CLAUDE.md`/`AGENTS.md` load when Claude first touches files there; `.claude/rules` with `paths:`; subagent inline `mcpServers` connect only for that subagent.
- Not scoped: plugins (`enabledPlugins` user/project/local only, no per-directory; project enable still needs per-clone install); `.mcp.json` root-only (tool names + server instructions load at startup even with tool search).
- Skill listing costs context every turn (1% budget); `disable-model-invocation: true` removes from listing (24 of 39 Pocock skills already do).
- `AGENTS.md` read natively only when no `CLAUDE.md`/`CLAUDE.local.md` exists at or above cwd.
- `.claude/skills/*` are NTFS junctions to `.agents/skills/*` locally, but git stores both as files: clones/worktrees get two drifting copies. skills CLI canonical copy is `.agents/skills`.
- `.claude/worktrees/` not gitignored.
