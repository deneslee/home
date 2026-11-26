---
id: R02
title: Convex architecture and Query/DB integration
status: planned
questions:
- Q42
- Q43
- Q44
- Q47
- Q48
- Q49
milestone: M1
blocked_by:
- R01
---

# Convex architecture and Query/DB integration

## Questions
Trace native reads, writes, pagination, subscription lifecycle, SSR, collection scope, auth cleanup, optimism and atomicity. Compare adapter maturity.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: Convex docs/design skills; TanStack Query/DB Intent; GitHub; Exa..
- Prerequisites: [R01](R01-starter-compatibility.md)
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q42, Q43, Q44, Q47, Q48, Q49. Do not need the archive to understand this brief.

## Prior findings and candidate direction
[Convex + Query](https://docs.convex.dev/client/tanstack/tanstack-query/) integrates live subscriptions with Query-shaped cache; native hooks can coexist. Prior guidance: no routine invalidation for live Convex queries; native pagination when needed, external HTTP uses ordinary Query invalidation, actions are not reactive queries. Subscription lifetime follows cache garbage collection; verify defaults, staleTime, retries and cleanup against exact versions. [Convex + Start](https://docs.convex.dev/client/tanstack/tanstack-start) supports SSR and loaders; auth must be available before protected reads. Original AI notes disagree on exact staleTime guidance; verify, not blindly copy.

[TanStack DB Convex collection](https://tanstack.com/db/latest/docs/collections/convex-collection) provides local collections and reactive joins/optimism; arbitrary client queries do not automatically become backend queries. Keep backend authorization and scope limits. Multiple calls are not automatically one atomic Convex transaction. Avoid overlapping optimistic mechanisms for same operation; review collection identity, auth teardown, SSR/hydration, memory, rollback and transaction semantics. [Convex runtimes](https://docs.convex.dev/functions/runtimes): native queries/mutations for reads/transactions; actions for network work; Node actions where needed. Separate public and internal functions; validate inputs and authorize server-side.

Compare native hooks only, Query-only and mixed integration. User preference: mixed integration, Convex authority for application-owned records, external authority explicit, DB evaluate early selectively, one optimistic owner, Convex-first backend. All pending review. [Original Convex notes](../../archive/M0/research-sources/convex-recommendations.md).

## Evidence required / completion
Data ownership matrix; compatibility notes; later test cases; recommendation and outstanding uncertainties.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [Convex docs index](https://www.convex.dev/llms.txt)
- [Convex best practices](https://docs.convex.dev/understanding/best-practices/)
- [Convex Components](https://docs.convex.dev/components/authoring)
- [Convex + Start](https://docs.convex.dev/client/tanstack/tanstack-start)
- [Convex + Query](https://docs.convex.dev/client/tanstack/tanstack-query/)
- [TanStack DB Convex collection](https://tanstack.com/db/latest/docs/collections/convex-collection)
- [Convex runtimes](https://docs.convex.dev/functions/runtimes)

Prior findings preserved from the earlier session; not newly verified. Current research not started. No final recommendation approved.
