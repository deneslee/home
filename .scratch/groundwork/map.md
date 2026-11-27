# Groundwork map

Type: wayfinder:map

## Destination

A ready-to-implement **groundwork plan**: starter at repo root installs/runs/builds/tests on pnpm + Node 26 with no Yarn/template leftovers; dependencies current and pruned; plugins/skills/MCPs placed by scope; reference repos selected and reachable. Implemented all together afterwards, then [foundation spec](../foundation/spec.md) continues with its Workspace restructure ticket.

## Notes

- Plan only: tickets decide; `task` tickets only gather facts (no destructive changes to the working tree; use a throwaway copy/branch). Implementation happens all together after the map clears.
- Implementation order: cleanup → dependencies → agent tooling → references. Decisions may run in parallel where unblocked.
- Grilling tickets: call skills `grilling` + `domain-modeling`. Research: `research`, sources Context7 → `gh` → Exa.
- Terms: [Glossary](../../docs/GLOSSARY.md). Prior decisions: [foundation spec](../foundation/spec.md).
- taze run one-off (`pnpm dlx taze`), not added as a dependency.

## Decisions so far

- [Agent scoping mechanics](issues/05-agent-scoping-mechanics.md): nested-dir skills/instructions, path rules and subagent `mcpServers` load by relevance; plugins and `.mcp.json` don't; skill junctions duplicate in git.
- [Reference repo health](issues/08-reference-repo-health.md): keep Trellaux, Mantine template, convex-meetings, Plutus (narrow); add Vite+ monorepo template, Mantine AppShell examples; skip 4.
- [Agent tooling catalog](issues/06-agent-tooling-catalog.md): Context7 + `gh`, TanStack Intent, Mantine MCP, Convex MCP + skill subset, Modern Web Guidance; skip Vercel React, Convex plugin default, TS LSP, GitHub MCP.

## Not yet specified

- **Groundwork implementation plan**: final ordered spec + tickets once cleanup decisions, dependency policy, agent tooling placement and reference selection resolve.

## Out of scope

- Foundation tickets beyond moving the app into `apps/web` (foundation spec).
- Tooling deep dive: react-doctor, fallow, lint rules, `vp run` caching.
- Convex deep dive.
- Permanent dependency updater choice (taze vs Renovate vs none).
