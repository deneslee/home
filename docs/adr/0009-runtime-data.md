---
id: ADR-0009
title: Runtime split and SSR
status: proposed
questions:
- Q45
- Q46
- Q47
- Q49
date: '2026-11-26'
blocked_by:
- R02
- R03
- R04
---

# Runtime split and SSR

Prefer selective SSR, Convex-first backend and native boundaries; user prefers Zustand for client state. Verify request isolation and state ownership before approving.

**Consequences:** Do not treat Zustand as authoritative backend cache; no auth provider or runtime finalized.

**Decision:** Not approved; selected preference pending human review.

## Evidence
- [R02 — Convex architecture and Query/DB integration](../planning/milestones/M1-technical-research/R02-convex-integration.md) (planned/deferred; not completed evidence)
- [R03 — TanStack Start, Router, Zustand and SSR](../planning/milestones/M1-technical-research/R03-tanstack-zustand.md) (planned/deferred; not completed evidence)
- [R04 — Authentication comparison](../planning/milestones/M1-technical-research/R04-authentication.md) (planned/deferred; not completed evidence)

Historical selections: [Q45](../planning/archive/M0/grilling-record.md#q45), [Q46](../planning/archive/M0/grilling-record.md#q46), [Q47](../planning/archive/M0/grilling-record.md#q47), [Q49](../planning/archive/M0/grilling-record.md#q49).
