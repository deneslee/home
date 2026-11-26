---
id: ADR-0007
title: Trusted extensions and explicit failure policy
status: accepted
questions:
- Q11
- Q41
date: '2026-11-26'
---

# Trusted extensions and explicit failure policy

Allow first-party and reviewed trusted third-party code, not arbitrary executable code. Reject unsafe or incompatible activation and keep required provider failures explicit; trust is not sandboxing.

**Consequences:** Data deletion/migration separate from uninstall; stronger runtime isolation on evidence.

## Evidence
- [R08 — Extension runtime feasibility](../planning/research/R08-extension-feasibility.md) (planned/deferred; not completed evidence)

Historical selections: [Q11](../planning/archive/M0/grilling-record.md#q11), [Q41](../planning/archive/M0/grilling-record.md#q41).
