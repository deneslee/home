# 13 Agent tooling

Status: resolved
Type: task

Apply [Agent tooling placement](07-agent-tooling-placement.md).

- Delete `scaffold-exercises` skill; keep other skills; keep `skills-lock.json`.
- Commit `.agents/skills` only; gitignore `.claude/skills`.
- Offline idempotent Node script linking `**/.agents/skills/<name>` → sibling `.claude/skills/<name>` (junction on Windows, symlink elsewhere); `SessionStart` hook in committed `.claude/settings.json`; fallback `postinstall`. Verify Claude follows junctions and sees same-session links.
- User-scope: Context7, `gh` (not committed). No root `.mcp.json`. Package-level tools install with owning foundation tickets.
- Gitignore `.claude/settings.local.json`, `.claude/worktrees/`.

Done: fresh clone + session start yields working `.claude/skills`; Codex/Antigravity read `.agents/skills`.

## Answer

Done 2026-11-27 in `b950998`, review fixes `91e79fe`. `scaffold-exercises` removed (dir + `skills-lock.json` entry); `.claude/skills` untracked and gitignored; `scripts/link-skills.mjs` links root `.agents/skills/*` (junction on Windows, relative symlink elsewhere), prunes stale links, silent when nothing changes; `SessionStart` hook in `.claude/settings.json`. Root only, not `**/.agents/skills`: extend when a package gets its own skills. Verified: fresh clone gets 38 links; a skill linked mid-session appears in the same session's skill list and in a subagent's. So no `postinstall` fallback. Context7 and `gh` already user-scope. Not verified: cloud sessions running the hook; Codex/Antigravity reading `.agents/skills` (from research, not tested).
