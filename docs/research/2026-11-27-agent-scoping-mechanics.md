# Agent scoping mechanics

Research 2026-11-27, ticket "Agent scoping mechanics". Claude Code v2.1.332 locally. Primary sources: Claude Code docs (code.claude.com, fetched as `.md` 2026-11-27), agents.md, agentskills.io, vercel-labs/skills `main` (2026-11-27, no SHA pinned). Doc version gates quoted as written; docs change fast, so re-verify before deciding.

## Answer in one table

| Mechanism | Truly conditional (absent until relevant) | Cost reducer only |
|---|---|---|
| Nested `<subdir>/.claude/skills` | Yes: loads on first read/edit of a file in that subdir | |
| Subdir `CLAUDE.md` / `AGENTS.md` | Yes: on first read/write/edit in that subdir | |
| `.claude/rules/*.md` with `paths:` | Yes: only when working with matching files | |
| Subagent inline `mcpServers` | Yes: only way to keep MCP tools out of main context | |
| Skill `paths:` | Activation scoped to globs; whether description is listed before a match is **not stated** (unverified) | |
| MCP tool search (default on) | | Tool names + server instructions still upfront |
| `disable-model-invocation: true` | | Description removed from listing; `/name` still works |
| `skillOverrides` (`name-only`/`user-invocable-only`/`off`) | | Not for plugin skills |
| Plugins (`enabledPlugins`) | No per-directory activation; scope = user / project / local | |
| Marketplace `relevance` signals | Suggests install only, never auto-installs | |

## Skills (Claude Code)

Source: [Skills](https://code.claude.com/docs/en/skills).

- Locations: enterprise (managed dir), personal `~/.claude/skills/`, project `.claude/skills/`, nested `<subdir>/.claude/skills/`, `--add-dir` dirs, plugin `<plugin>/skills/`.
- Precedence: enterprise > personal > project on name clash. Project-root + nested both load. Plugin skills always load alongside (namespaced `/plugin-name:skill-name`).
- Discovery: `.claude/skills/` in start dir and every parent up to repo root at startup. Dirs **below** start dir load "the first time Claude reads or edits a file in that subdirectory and stay available for the rest of the session"; `/add-dir <subdir>` loads sooner (v2.1.257+).
- Naming: dir name (or frontmatter `name`) is the command. Nested skill clashing with another gets path prefix: `apps/web/.claude/skills/deploy` -> `/apps/web:deploy`.
- Symlinks: entries in enterprise/personal/project location may be symlinks to dirs elsewhere; loaded once even if several locations point at same target. Junctions not mentioned explicitly; work in practice here (see Local findings).
- Claude Code does **not** read `.agents/skills/` (no mention in skills doc; vercel-labs/skills maps `claude-code` -> `.claude/skills/`, [agents.md](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)). Hence the links.
- `paths` frontmatter: "Glob patterns for the files that activate this skill", relative to cwd, matches only files inside that dir; not in sibling worktrees even with `/add-dir`. Docs do not say whether the description stays out of the listing until a match. **Unverified.**
- Context loading table (docs): default = description in context, body on invoke; `disable-model-invocation: true` = description **not** in context, body on `/name`; `user-invocable: false` = description in context, hidden from `/` menu.
- Listing cost: "Every skill in the skill listing adds to your context on every turn, whether or not Claude ever uses it." Per-entry `description`+`when_to_use` cap 1,536 chars (`skillListingMaxDescChars`). Listing budget 1% of context window (`skillListingBudgetFraction`, or `SLASH_COMMAND_TOOL_CHAR_BUDGET`); on overflow, descriptions of least-invoked skills are dropped (names stay). Tools: `/context`, `/doctor`, `/skill-doctor` (flags never-invoked skills).
- `skillOverrides` (settings, `/skills` menu writes to `.claude/settings.local.json`): `on` / `name-only` / `user-invocable-only` / `off`. "Plugin skills are not affected by `skillOverrides`. Manage those through `/plugin` instead."
- After compaction: most recent invocation of each skill re-attached, first 5,000 tokens each, 25,000 combined.
- Worktrees ([Worktrees](https://code.claude.com/docs/en/worktrees)): worktree with its own `.claude/skills` loads only that copy; without one, main checkout's project skills are read through (v2.1.277+).
- Standard: [Agent Skills spec](https://agentskills.io/specification) progressive disclosure: metadata (~100 tokens) at startup for all skills, body on activation, resources on demand. Spec `description` max 1024 chars; no location/discovery rules in spec.

## Plugins and marketplaces

Sources: [Discover plugins](https://code.claude.com/docs/en/discover-plugins), [Settings reference](https://code.claude.com/docs/en/settings-reference), [Plugins for orgs](https://code.claude.com/docs/en/plugins/org), [Plugin relevance](https://code.claude.com/docs/en/plugins/relevance), [MCP](https://code.claude.com/docs/en/mcp).

- Install scopes -> file: user `~/.claude/settings.json`; project `.claude/settings.json` (committed); local `.claude/settings.local.json`. Override order local > project > user.
- `enabledPlugins`: object `"plugin-name@marketplace-name": true|false`, any settings file. Unset falls back to plugin `defaultEnabled`. `false` at project/local scope disables a user-enabled plugin for that repo.
- Project `enabledPlugins` "doesn't install them": each contributor runs `claude plugin install <name>@<marketplace> --scope project` once per clone (exception: local `directory`/`file` marketplace with relative-path source). Else `/plugin` Errors tab shows "isn't installed here".
- `extraKnownMarketplaces` in `.claude/settings.json` registers marketplace for repo users only after workspace trust is accepted; ignored silently in untrusted folder (incl. `-p`). `claude-plugins-official` needs no entry if a plugin from it is enabled.
- Enabled plugin's MCP servers start automatically; tool names `mcp__plugin_<plugin>_<server>__<tool>`. Plugin components: skills, commands, agents, hooks, `mcpServers`, `lspServers`, output styles ([manifest reference](https://code.claude.com/docs/en/plugins-reference)).
- No per-directory plugin activation found. Granularity = per repo (project/local scope).
- `relevance` block in `marketplace.json` (signals: cwd, files read, CLI commands): spinner tip / session-start note / Discover pin; "Claude Code never installs the plugin automatically." Terminal requires marketplace allowlisted in managed settings.

## MCP servers

Source: [MCP](https://code.claude.com/docs/en/mcp).

- Scopes: local (default; `~/.claude.json` under project path, private), project (`.mcp.json` at project root, committed), user (`~/.claude.json`, all projects). Precedence: local > project > user > plugin > claude.ai connectors; `managedMcpServers` above all. Whole entry from winning source, no field merge.
- `.mcp.json` servers need interactive approval; `claude mcp reset-project-choices` resets. `enableAllProjectMcpServers` / `enabledMcpjsonServers` in committed `.claude/settings.json` ignored in untrusted folder; `disabledMcpjsonServers` always rejects. `-p`/SDK runs load project servers without asking.
- No subdirectory-scoped `.mcp.json` found in docs. Only project root.
- Tool search: on by default; "Only tool names and server instructions load at session start". `ENABLE_TOOL_SEARCH`: unset/`true` defer all; `auto` load upfront while under 10% of context; `auto:N` custom %; `false` all upfront. Off on pre-Opus-4/Sonnet-4 models, some Agent Platform/Foundry, HIPAA, `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS`. Per-tool `_meta["anthropic/alwaysLoad"]`, per-server `alwaysLoad`. Truncation: server instructions 4,096 chars; deferred tool description 16,384.
- Output cap `MAX_MCP_OUTPUT_TOKENS` env var.

## Subagents

Source: [Subagents](https://code.claude.com/docs/en/sub-agents).

- Frontmatter (camelCase, case-sensitive, unknown ignored): required `name`, `description`; optional `tools`, `disallowedTools`, `model` (`sonnet`/`opus`/`haiku`/`fable`/full ID/`inherit`), `permissionMode`, `maxTurns`, `autoCompactWindow`, `skills`, `mcpServers`, `hooks`, `memory`, `background`, `omitClaudeMd`, `effort`, `isolation`, `color`, `initialPrompt`, `experimental`. Plugin subagents ignore `permissionMode`, `hooks`, `initialPrompt`.
- `mcpServers`: list of inline definitions or string references. Inline: "connected when the subagent starts ... and disconnected when the last agent using them finishes". String reference "share[s] the parent session's connection". Docs: "To keep an MCP server out of the main conversation entirely ... define it inline here rather than in `.mcp.json`." Inline servers in project `.claude/agents/` load only after folder trust.
- `skills`: preloads full content of listed skills (first 32 names) at subagent start. "controls which skills are preloaded, not which skills the subagent can access"; block via omitting `Skill` from `tools` or `disallowedTools`. `disable-model-invocation: true` skills can't be preloaded.
- `tools` default: inherit all built-in + MCP tools of main conversation. Server-level patterns: `tools: mcp__github__*`, `disallowedTools: mcp__github` or `mcp__*`.
- Locations/priority: managed > `--agents` CLI > project `.claude/agents/` (closest to cwd wins on nested) > `~/.claude/agents/` > plugin `agents/`.

## Instruction files (CLAUDE.md / AGENTS.md)

Sources: [Memory](https://code.claude.com/docs/en/memory), [agents.md](https://agents.md/).

- `CLAUDE.md`/`CLAUDE.local.md` in cwd and all ancestors load at launch, concatenated root-first. Subdir files load once Claude reads/writes/edits a file in that subdir (single-file `cat`/`head` counts). `@imports` max 4 hops; imports don't reduce context cost.
- AGENTS.md native (v2.1.277+): default mode `claude-md-or-agents-md` reads `AGENTS.md` only if no `CLAUDE.md`/`.claude/CLAUDE.md`/`CLAUDE.local.md` in cwd or above (`~/.claude/CLAUDE.md`, managed, rules don't count). Startup: every `AGENTS.md`/`.claude/AGENTS.md` cwd and above. Subdir `AGENTS.md` when Claude opens a file there with **Read tool** and that subdir has no CLAUDE.md. Alt mode `claude-md-and-agents-md` via `pluginConfigs["cc-plugin-agents-md@builtin"].options.instructionFiles` (user/`--settings`/managed only). Fallback: `@AGENTS.md` import from `CLAUDE.md`.
  - Note: adding a `CLAUDE.local.md` silently stops AGENTS.md loading in default mode.
- `.claude/rules/**/*.md`, `paths:` frontmatter only field read; conditional on matching files.
- `claudeMdExcludes` (globs on absolute paths, arrays merge across layers) skips unwanted ancestor/other-team files; not managed CLAUDE.md.
- Subagents in `.claude/worktrees/` take instruction files from main conversation, not worktree root.
- agents.md spec: "closest AGENTS.md to the edited file wins; explicit user chat prompts override everything." Defines nothing for skills, MCP, or tool scoping.

## Local findings (this repo)

- Main checkout `C:\_DEV\home`: all 39 `.claude/skills/*` are NTFS **junctions** (reparse tag `0xa0000003`, Mount Point) -> `C:\_DEV\home\.agents\skills\<name>` (absolute target). `.claude/skills` itself is a normal dir.
- Git tracks both trees as regular `100644` files with identical blob SHAs (e.g. `.claude/skills/ask-matt/SKILL.md` and `.agents/skills/ask-matt/SKILL.md` both `4bfeeb61`). Junctions not preserved in git. This worktree (fresh checkout) has 0 junctions: plain duplicate copies. Observed consequence: clones/worktrees get two independent copies that can drift; `skills check`/`list` hash only `.agents/skills`.
- skills CLI ([vercel-labs/skills](https://github.com/vercel-labs/skills), `src/installer.ts` on `main`): canonical dir `<cwd>/.agents/skills` (`~/.agents/skills` with `-g`); links into each agent dir (`claude-code` -> `.claude/skills/`); on `win32` uses `symlink(..., 'junction')` with absolute target, falls back to copy if linking fails; `--copy` forces copies. [`skills-lock.json` v2](https://github.com/vercel-labs/skills/blob/main/README.md) records `source`, `commit`, `sourceType`, `skillPath`, `computedHash` (hash of files in `.agents/skills/<name>`); `install --frozen-lockfile` / `experimental_install` restore pinned commits; `update` moves `commit`. All 39 entries here: `mattpocock/skills` @ `6f7f783`.
- skills CLI vs plugin marketplace (comparison inferred from both docs sets, not stated by either): CLI = vendored files in repo, cross-agent, lockfile+hash, no enable/disable, no namespacing, no MCP/hooks. Marketplace = Claude Code only, cached outside repo, per-scope `enabledPlugins` toggle, namespaced skills, bundles agents/hooks/MCP, needs per-clone install.
- Context cost cross-check: 24/39 skills set `disable-model-invocation: true`; remaining 15 (code-review, codebase-design, diagnosing-bugs, domain-modeling, git-guardrails-claude-code, grilling, migrate-to-shoehorn, pr, prototype, research, scaffold-exercises, setup-pre-commit, tdd, wizard, writing-for-agents) exactly match the project skills in this session's skill listing. Confirms docs table.
- No `.mcp.json`, no root `CLAUDE.md` / `CLAUDE.local.md`: repo relies on native AGENTS.md reading. `.claude/settings.json` sets `disableClaudeAiConnectors: true`, `syncClaudeAiSkills: false`, `syncClaudeAiPlugins: false`.
- `.claude/worktrees/` not in `.gitignore` (worktrees doc recommends adding it). Untested: whether main session treats `.claude/worktrees/*/.claude/skills` as nested skills after reading files there.

## Open / unverified

- Skill `paths:` pre-match listing behavior.
- Junction (vs symlink) explicitly supported by Claude Code docs: works empirically, not documented.
- Exact token cost of deferred MCP tool names; not quantified in docs.
