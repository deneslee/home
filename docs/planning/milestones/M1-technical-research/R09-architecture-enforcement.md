---
id: R09
title: Architecture enforcement
status: planned
questions:
- Q59
- Q24
- Q28
- Q49
milestone: M1
blocked_by:
- R01
- R05
---

# Architecture enforcement

## Questions
Compare native checks, package exports and graph tools; identify actual unsupported constraints.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: Oxlint/Vite+ docs; dependency-cruiser; GitHub; codebase-design..
- Prerequisites: [R01](R01-starter-compatibility.md), [R05](R05-pnpm-viteplus.md)
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q59, Q24, Q28, Q49. Do not need the archive to understand this brief.

## Prior findings and candidate direction
Accepted rules: explicit public exports, acyclic dependencies, meaningful internal seams, mechanical enforcement. Proposed tools: TS/package exports, Oxlint restricted imports, [Start import protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection), Convex public/internal functions; [dependency-cruiser](https://github.com/sverweij/dependency-cruiser) for graphs/cycles/unsupported rules, including Mermaid. Verify what each actually enforces (package exports alone may not stop relative deep imports). No rules/config tested; Q59 unanswered. Keep native tooling first as proposal.

## Evidence required / completion
Minimal rules and enforcement choice; example verification criteria, not config implementation.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [Pocock codebase-design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md)
- [dependency-cruiser](https://github.com/sverweij/dependency-cruiser)
- [Start import protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection)

Prior findings preserved from the earlier session; not newly verified. Current research not started. No final recommendation approved.
