# Groundwork map

Type: wayfinder:map

## Destination

A ready-to-implement **groundwork plan**: starter at repo root installs/runs/builds/tests on pnpm + Node 26 with no Yarn/template leftovers; dependencies current and pruned; plugins/skills/MCPs placed by scope; reference repos selected and reachable. Implemented all together afterwards, then [foundation spec](../foundation/spec.md) continues with its Workspace restructure ticket.

## Notes

- Plan only: tickets decide; `task` tickets only gather facts (no destructive changes to the working tree; use a throwaway copy/branch). Implementation happens all together after the map clears.
- Implementation order: dependencies → cleanup; agent tooling parallel; references/guardrail last (see spec). Decisions may run in parallel where unblocked.
- Grilling tickets: call skills `grilling` + `domain-modeling`. Research: `research`, sources Context7 → `gh` → Exa.
- Terms: [Glossary](../../docs/GLOSSARY.md). Prior decisions: [foundation spec](../foundation/spec.md).
- taze run one-off (`pnpm dlx taze major`, allowed in `.claude/settings.json`; never `-w`), not added as a dependency.
- Throwaway copy: `git worktree add --detach C:\_DEV\gw-<slug>` (short path avoids Windows long-path tool failures; pnpm store makes install fast); `git worktree remove` after.
- Tool failure with no obvious cause → `/diagnosing-bugs` (red loop first); question about how a tool behaves → research ticket.

## Decisions so far

- [Agent scoping mechanics](issues/05-agent-scoping-mechanics.md): nested-dir skills/instructions, path rules and subagent `mcpServers` load by relevance; plugins and `.mcp.json` don't; skill junctions duplicate in git.
- [Reference repo health](issues/08-reference-repo-health.md): keep Trellaux, Mantine template, convex-meetings, Plutus (narrow); add Vite+ monorepo template, Mantine AppShell examples; skip 4.
- [Agent tooling catalog](issues/06-agent-tooling-catalog.md): Context7 + `gh`, TanStack Intent, Mantine MCP, Convex MCP + skill subset, Modern Web Guidance; skip Vercel React, Convex plugin default, TS LSP, GitHub MCP.
- [Starter health check](issues/01-starter-health-check.md): install fails on missing `vitest` catalog entry; then build/typecheck/vitest/lint pass; `check`/knip fail on CRLF + unignored agent dirs; no lockfile, Yarn CI, `.node-version` 24, stray `.1.gitignore`.
- [Dependency report](issues/02-dependency-report.md): majors stylelint 18 (+scss config), jsdom 31, jest-dom 8; Mantine/builder-vite patches; keep vitest 5.1.1 (Vite+ pin); TS 7 fine; TanStack DB excludes dead; only peer gap storybook↔vite-plus. taze not run.
- [Cleanup decisions](issues/03-cleanup-decisions.md): pnpm CI + lockfile, LF `.gitattributes`, merge `.1.gitignore`; remove Storybook, Renovate, visualizer, stylelint, template components; keep `test-utils`, `.vscode`; minimal README; package `home`.
- [Agent tooling placement](issues/07-agent-tooling-placement.md): commit `.agents/skills` only, `SessionStart`-hook link script makes `.claude/skills`; keep all Pocock skills but `scaffold-exercises`; heavy MCP in subagents; local TanStack skills, no Intent; install with owning foundation ticket.
- [Reference selection and access](issues/09-reference-selection.md): no clones or pins; agents search remotely (`gh`, GitHub MCP, DeepWiki, Sourcegraph); list merged into RESEARCH.md `Refs` line.
- [Dependency policy](issues/04-dependency-policy.md): carets + lockfile, Mantine exact 9.8.2; jsdom 31, jest-dom 8; catalog vite/vite-plus/vitest; minimumReleaseAge 3d; toolchain pinned to Node 26; no updater.
- [Docs guardrail](issues/10-docs-guardrail.md): `vp fmt --check` + `lychee --offline` as CI steps; no pre-commit hook.
- [Groundwork implementation plan](spec.md): dependencies → cleanup → agent tooling (parallel) → references/guardrail; tickets 11-14 (11 dependencies, 12 cleanup, 13 agent tooling, 14 references + docs guardrail).
- Groundwork implemented 2026-11-27 (tickets [11](issues/11-impl-dependencies.md)-[14](issues/14-impl-references-guardrail.md) resolved, CI green on `91e79fe`). Pushed to `main`, not `dev` as spec Notes said.

## Not yet specified

- None. Plan written: [spec](spec.md), tickets 11-14.

## Out of scope

- Foundation tickets beyond moving the app into `apps/web` (foundation spec).
- Tooling deep dive: react-doctor, fallow, lint rules, `vp run` caching.
- Convex deep dive.
- Permanent dependency updater choice (taze vs Renovate vs none).
