---
id: R05
title: pnpm and Vite+ workflow
status: planned
questions:
- Q51
- Q52
- Q53
- Q63
milestone: M1
blocked_by:
- R01
---

# pnpm and Vite+ workflow

## Questions
Inspect workspace globs, catalogs, persistent tasks, codegen, cache inputs/outputs and CI compatibility; no Turbo/Nx unless justified.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: GitHub; Exa; pnpm/Vite+ docs; research skill..
- Prerequisites: [R01](R01-starter-compatibility.md)
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q51, Q52, Q53, Q63. Do not need the archive to understand this brief.

## Prior findings and candidate direction
Prior recommendation: pnpm workspaces + Vite+ toolchain, avoid Turbo/Nx until evidence. [Vite+ task runner](https://viteplus.dev/guide/run) documents filtering, dependency order and caching; [pnpm workspaces](https://pnpm.io/workspaces) and catalogs support shared dependencies. Starter uses Yarn conventions; review translation, lockfile, Node/package manager pin, peer compatibility, persistent processes (Start + convex dev), code generation/CI and generated refs. Original Convex notes suggest committing _generated and CLI --start/concurrent tasks; verify current guidance. Compare native scripts, Vite+, Turbo and Nx only against actual unmet requirements. No toolchain execution.

## Evidence required / completion
Recommended toolchain and reproducible commands concept; known risks.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [Mantine starter](https://github.com/mantinedev/mantine-tanstack-start-template)
- [pnpm workspaces](https://pnpm.io/workspaces)
- [Vite+ task runner](https://viteplus.dev/guide/run)
- [Turborepo repository organization](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository)

Prior findings preserved from the earlier session; not newly verified. Current research not started. No final recommendation approved.
