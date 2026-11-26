---
id: ADR-0001
title: Monorepo and hybrid modular organization
status: accepted
questions:
- Q1
- Q2
- Q19
- Q20
- Q24
- Q28
date: '2026-11-26'
---

# Monorepo and hybrid modular organization

Choose a flat monorepo with cohesive packages and private internal modules rather than layer-only organization or one package per capability. Shared development and enforceable seams support reuse while limiting package overhead.

**Consequences:** Grouping later; independent extraction only on evidence.

## Evidence
- [R012 — Monorepo patterns and simplicity](../planning/milestones/M0-technical-foundation-design/R012-monorepo-patterns.md)

Historical selections: [Q1](../planning/archive/M0/grilling-record.md#q1), [Q2](../planning/archive/M0/grilling-record.md#q2), [Q19](../planning/archive/M0/grilling-record.md#q19), [Q20](../planning/archive/M0/grilling-record.md#q20), [Q24](../planning/archive/M0/grilling-record.md#q24), [Q28](../planning/archive/M0/grilling-record.md#q28).
