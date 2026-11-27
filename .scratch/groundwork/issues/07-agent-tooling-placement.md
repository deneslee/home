# Agent tooling placement

Type: grilling
Status: resolved
Blocked by: 05, 06

## Question

Which skills/plugins/MCPs to install, and at which scope (user, project, package directory, subagent)? Which of the 40 installed Pocock skills to keep; resolve `.agents` vs `.claude` duplication (local NTFS junctions, but git stores both trees as files, so clones get two drifting copies: commit one tree and recreate the other after clone?); what is committed vs user-local; how the custom Mantine MCP option fits.

## Comments

- 2026-11-27 grilling (in progress). Agents used: Claude Code, Codex, Antigravity. Settled: T1 multi-agent; T2 commit `.agents/skills` only, gitignore `.claude/skills`, recreate via hook; T4 scopes (user: Context7, `gh`; project: kept skills; app dir: Mantine, Modern Web Guidance, TanStack; Convex dir: Convex subset; heavy MCP in subagents, no root `.mcp.json`); T5 install with owning foundation ticket; T7 official Mantine MCP in subagent; T10 Claude-first package scoping. Facts: Codex + Antigravity read `.agents/skills` (cwd→root / workspace→root), Claude only `.claude/skills`; skills CLI junctions on Windows, `experimental_install` restores from lock (fetches git sources). Open: prune list, cloud/user-scope, TanStack local skills vs Intent, Chrome DevTools MCP timing, link mechanism + trigger.

## Answer

Grilled 2026-11-27. Agents: Claude Code, Codex, Antigravity. Facts: [agent scoping](../../../docs/research/2026-11-27-agent-scoping-mechanics.md), [catalog](../../../docs/research/2026-11-27-agent-tooling-catalog.md); Codex + Antigravity read `.agents/skills` (cwd/workspace up to root), Claude only `.claude/skills`.

- **Skill trees**: commit `.agents/skills` only (skills CLI canonical, `skills-lock.json` kept); gitignore `.claude/skills`. An offline, idempotent Node script links each `**/.agents/skills/<name>` into the sibling `.claude/skills/<name>` (junction on Windows, symlink elsewhere); not `skills install` (experimental, refetches). Trigger: Claude Code `SessionStart` hook; fallback `postinstall` if implementation shows skills created by the hook aren't seen in the same session or cloud doesn't run the hook. Verify Claude follows junctions; use real symlinks if not.
- **Pocock skills**: keep all except `scaffold-exercises`. User-invoked-only skills (24) cost no context; `setup-matt-pocock-skills` is referenced by several skills.
- **Scopes**: user: Context7, `gh`. Project (committed): kept skills. App dir: Mantine skill (`mantine-form`), Modern Web Guidance, local TanStack skills. Convex package dir: hand-picked `convex/agent-skills` subset. Heavy MCP (Mantine official `@mantine/mcp-server`, Convex MCP) only as subagent inline `mcpServers`; no root `.mcp.json`. Package scoping is Claude-first; Codex/Antigravity get package skills when started in that dir.
- **TanStack**: no Intent, no approval of its `skills` build; copy the needed skills from the router/start packages into the app dir, pinned to the installed version, recopied on TanStack upgrades. Subset chosen by the foundation ticket that creates the app dir.
- **Timing**: each tool installed by the foundation ticket creating its package; groundwork does only the skills cleanup + link script + user-scope tools. Chrome DevTools MCP in a subagent when UI work starts.
- **Committed vs local**: commit `.claude/settings.json`, subagent definitions, `.agents/skills`, link script. Local: `settings.local.json`, user plugins, `.claude/worktrees/`, `.claude/skills` links. Cloud sessions lack user-scope Context7, `gh` auth, user plugins.
