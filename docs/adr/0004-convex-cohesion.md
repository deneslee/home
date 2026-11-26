---
id: ADR-0004
title: Keep Convex cohesive; selectively abstract capabilities
status: accepted
questions:
- Q9
- Q25
- Q27
- Q30
date: '2026-11-26'
---

# Keep Convex cohesive; selectively abstract capabilities

Use one cohesive packages/convex rather than provider-per-package decomposition. Preserve native transactional and reactive behavior; use ordinary modules before local or distributed Convex Components.

**Consequences:** Deployment per application environment initially; backend substitution is selective, not a promise of complete portability.

## Evidence
- [R012 — Monorepo patterns and simplicity](../planning/milestones/M0-technical-foundation-design/R012-monorepo-patterns.md)
- [R02 — Convex architecture and Query/DB integration](../planning/milestones/M1-technical-research/R02-convex-integration.md) (planned/deferred; not completed evidence)

Historical selections: [Q9](../planning/archive/M0/grilling-record.md#q9), [Q25](../planning/archive/M0/grilling-record.md#q25), [Q27](../planning/archive/M0/grilling-record.md#q27), [Q30](../planning/archive/M0/grilling-record.md#q30).
