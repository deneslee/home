---
id: T001
title: Architecture discovery
milestone: M0
type: decision
execution: HITL
status: done
---

# Architecture discovery

## Objective
Capture a reusable technical foundation before product-domain planning.

## Result
Accepted architecture direction, not a scaffold:

```mermaid
flowchart TD
  A[apps/web: composition] --> U[packages/ui]
  A --> C[packages/convex]
  A -. when justified .-> K[packages/core]
```

- Hybrid modular organization: flat cohesive workspace packages; vertical behavior modules internally. Public exports, acyclic imports, native frameworks, meaningful mechanical seams.
- `ui`: reusable presentation; no application/backend internals. `convex`: cohesive backend + consumer-facing integration, ordinary modules → local Components → distributed Components. `core`: minimal framework-independent mechanisms, only when needed. Product domain later. Host owns provider selection and composition by execution environment.
- Module = interface + implementation; interface = behavioral contract, not just type; seam = place behavior can vary; adapter = concrete implementation satisfying it; depth = leverage per interface knowledge; locality = behavior/knowledge concentrated. Package is a distribution unit, not synonymous with module. Capability = functionality; provider implements capability; extension may contribute multiple capabilities across runtimes.
- Extension categories: alternative providers, new capabilities, connectors, UI, navigation/routes, commands, lifecycle and explicit default replacement. Build-time first, runtime activation then managed installation and dynamic loading where justified. Trusted third parties, no assumed sandbox.
- Native default APIs unless real seam; explicit selection, common behavioral contracts + optional capabilities; cardinality per capability. Deployment-wide initially, contextual later; shared workspace, publish later.
- Deferred: actual UI/shell (future concept includes global nav/search, sidebar, context bar, chatbot), product domain/schema, implementation, registries, SDK, runtime loader, offline engine.

## Acceptance criteria
- [x] Architecture questions captured and status preserved.
- [x] Accepted baseline separated from unreviewed technology choices.

## References
- [Historical Q1–Q68](../../archive/M0/grilling-record.md)
- [Architectural decisions](../../../adr/README.md)
- [Monorepo research](R012-monorepo-patterns.md)
