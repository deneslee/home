---
id: ADR-0002
title: Reusable foundation, not a platform upfront
status: accepted
questions:
- Q7
- Q10
- Q14
- Q18
- Q26
- Q29
- Q30
- Q31
date: '2026-11-26'
---

# Reusable foundation, not a platform upfront

Build reusable packages in a shared workspace; separate technical core from future product domain. A minimal core and selective native integration avoid the cost of a speculative platform while preserving future reuse.

**Consequences:** Do not create empty core, domain, registry or SDK; version packages only on actual distribution need.

## Evidence
- [R012 — Monorepo patterns and simplicity](../planning/milestones/M0-technical-foundation-design/R012-monorepo-patterns.md)

Historical selections: [Q7](../planning/archive/M0/grilling-record.md#q7), [Q10](../planning/archive/M0/grilling-record.md#q10), [Q14](../planning/archive/M0/grilling-record.md#q14), [Q18](../planning/archive/M0/grilling-record.md#q18), [Q26](../planning/archive/M0/grilling-record.md#q26), [Q29](../planning/archive/M0/grilling-record.md#q29), [Q30](../planning/archive/M0/grilling-record.md#q30), [Q31](../planning/archive/M0/grilling-record.md#q31).
