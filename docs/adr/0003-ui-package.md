---
id: ADR-0003
title: Independent reusable UI package
status: accepted
questions:
- Q3
- Q5
- Q24
date: '2026-11-26'
---

# Independent reusable UI package

Use packages/ui for reusable presentation and keep product-specific behavior in application modules. A distinct public interface provides isolation and reuse without coupling presentation to Convex or the application host.

**Consequences:** Actual UI components and shell out of scope; dependency rules enforce separation.

## Evidence
- [R012 — Monorepo patterns and simplicity](../planning/milestones/M0-technical-foundation-design/R012-monorepo-patterns.md)

Historical selections: [Q3](../planning/archive/M0/grilling-record.md#q3), [Q5](../planning/archive/M0/grilling-record.md#q5), [Q24](../planning/archive/M0/grilling-record.md#q24).
