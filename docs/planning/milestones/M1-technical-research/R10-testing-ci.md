---
id: R10
title: Testing and CI
status: planned
questions:
- Q60
- Q61
- Q62
- Q68
milestone: M1
blocked_by:
- R02
- R03
- R04
- R05
- R09
---

# Testing and CI

## Questions
Compare simulated vs local Convex tests; auth, SSR, reactivity and boundary checks; design small verification gate.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: Pocock tdd; Convex testing; Vitest/Playwright docs; GitHub..
- Prerequisites: [R02](R02-convex-integration.md), [R03](R03-tanstack-zustand.md), [R04](R04-authentication.md), [R05](R05-pnpm-viteplus.md), [R09](R09-architecture-enforcement.md)
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q60, Q61, Q62, Q68. Do not need the archive to understand this brief.

## Prior findings and candidate direction
Round 10 recommendations unanswered: Vitest + convex-test + Testing Library + focused Playwright; behavior-first TDD where meaningful, flexible verification for mechanical changes; lean GitHub Actions checks. [Convex test](https://docs.convex.dev/testing/convex-test) simulated backend vs real local backend; compare coverage of auth, subscriptions, transaction semantics and runtime behavior. [GitHub Actions](https://docs.github.com/en/actions) align CI/local checks: lockfile, format/lint/type, boundaries, tests, build, generated code as applicable. No coverage percentage or CI/CD complexity by default. Exit validation: typed queries/writes, SSR/hydration, identity/authorization, no duplicate state, zero-cost remote access, scoped agent work; no product domain needed. No execution tests performed.

## Evidence required / completion
Test strategy and acceptance matrix; no code or CI changes.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [Convex testing](https://docs.convex.dev/testing/convex-test)
- [GitHub Actions](https://docs.github.com/en/actions)
- [Pocock skills repository](https://github.com/mattpocock/skills)

Prior findings preserved from the earlier session; not newly verified. Current research not started. No final recommendation approved.
