---
id: ADR-0005
title: Application-owned composition and capability interfaces
status: accepted
questions:
- Q15
- Q21
- Q22
- Q31
- Q32
- Q33
- Q34
- Q35
- Q38
date: '2026-11-26'
---

# Application-owned composition and capability interfaces

Capabilities own small behavioral interfaces when justified; host selects concrete providers at environment-specific composition points. Defaults obey the same contract as alternatives, with explicit replacement and compatibility checks.

**Consequences:** No automatic overrides, global mixed-runtime registry or core dependency on concrete providers.

## Evidence
- [R012 — Monorepo patterns and simplicity](../planning/milestones/M0-technical-foundation-design/R012-monorepo-patterns.md)
- [R08 — Extension runtime feasibility](../planning/research/R08-extension-feasibility.md) (planned/deferred; not completed evidence)

Historical selections: [Q15](../planning/archive/M0/grilling-record.md#q15), [Q21](../planning/archive/M0/grilling-record.md#q21), [Q22](../planning/archive/M0/grilling-record.md#q22), [Q31](../planning/archive/M0/grilling-record.md#q31), [Q32](../planning/archive/M0/grilling-record.md#q32), [Q33](../planning/archive/M0/grilling-record.md#q33), [Q34](../planning/archive/M0/grilling-record.md#q34), [Q35](../planning/archive/M0/grilling-record.md#q35), [Q38](../planning/archive/M0/grilling-record.md#q38).
