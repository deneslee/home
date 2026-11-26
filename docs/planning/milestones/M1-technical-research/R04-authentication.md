---
id: R04
title: Authentication comparison
status: planned
questions:
- Q54
- Q46
- Q49
milestone: M1
blocked_by:
- R01
---

# Authentication comparison

## Questions
Compare Convex Auth, Better Auth, Clerk and WorkOS; security, SSR, identity ownership, migrations, personal free tiers.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: Convex auth docs/skills; TanStack Start skills; GitHub; Exa..
- Prerequisites: [R01](R01-starter-compatibility.md)
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q54, Q46, Q49. Do not need the archive to understand this brief.

## Prior findings and candidate direction
Prior shortlist: [Convex Auth](https://docs.convex.dev/auth/convex-auth) and [Better Auth + Convex](https://labs.convex.dev/better-auth) for control/integration; [Clerk](https://docs.convex.dev/client/tanstack/tanstack-start/clerk) and [WorkOS AuthKit](https://docs.convex.dev/auth/authkit/add-to-app) managed alternatives. Identity is not authorization; backend functions must enforce access. No provider approved. Compare current support status, SSR session/identity propagation, secure storage, account migration, maintenance, provider dependencies and zero-cost eligibility; no production credentials.

## Evidence required / completion
Decision comparison; provider proposal and verification plan; no credentials/provisioning.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [Convex authentication](https://docs.convex.dev/auth)
- [Better Auth + Convex](https://labs.convex.dev/better-auth)
- [Clerk Start integration](https://docs.convex.dev/client/tanstack/tanstack-start/clerk)
- [WorkOS AuthKit](https://docs.convex.dev/auth/authkit/add-to-app)
- [Convex Auth](https://docs.convex.dev/auth/convex-auth)
- [Convex + Start](https://docs.convex.dev/client/tanstack/tanstack-start)

Prior findings preserved from the earlier session; not newly verified. Current research not started. No final recommendation approved.
