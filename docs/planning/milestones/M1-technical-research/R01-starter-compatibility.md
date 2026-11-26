---
id: R01
title: Starter and version compatibility
status: planned
questions:
- Q50
- Q53
milestone: M1
---

# Starter and version compatibility

## Questions
Compare starter files, pin source commit, dependency/peer/runtime matrix, Yarn migration risk. No clone.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: GitHub; Exa; relevant package docs/Intent; research skill..
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q50, Q53. Do not need the archive to understand this brief.

## Prior findings and candidate direction
Prior inspection: [Mantine Start template](https://github.com/mantinedev/mantine-tanstack-start-template) already combines Mantine, Start and Vite+/Oxc; used Yarn catalogs/resolutions. pnpm migration must preserve those semantics. No exact dependency matrix established.

| Reference | Prior observation |
|---|---|
| [Plutus](https://github.com/mashafrancis/plutus) | pnpm/Vite+/Convex monorepo, other UI stack. |
| [Convex Meetings](https://github.com/saranatour1/convex-meetings) | Workspace/orchestration reference. |
| [Solomou template](https://github.com/richardsolomou/template-tanstack-start-convex) | Query/SSR integration reference. |
| [Trellaux](https://github.com/TanStack/router/tree/main/examples/react/start-convex-trellaux) | Official example. |
| [Kickstart](https://github.com/Balastrong/kickstart) | Uploaded lead; not independently verified. |
| [create-convex-monorepo](https://github.com/adamtrip-solutions/create-convex-monorepo) | Uploaded lead; not independently verified. |

Preference: Mantine starter plus selective patterns, not merge repos. Compare Convex-first and official TanStack alternatives. Pin starter commit and check current package manager/version requirements. Prior source [original starter conversation](../../archive/M0/research-sources/tanstack-convex-vite-repos.md).

## Evidence required / completion
Compatible version matrix, starter selection rationale; identify blockers.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [Mantine starter](https://github.com/mantinedev/mantine-tanstack-start-template)
- [Convex docs index](https://www.convex.dev/llms.txt)
- [TanStack docs index](https://tanstack.com/llms.txt)
- [Vite+ task runner](https://viteplus.dev/guide/run)

Prior findings preserved from the earlier session; not newly verified. Current research not started. No final recommendation approved.
