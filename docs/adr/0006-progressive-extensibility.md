---
id: ADR-0006
title: Progressive extensibility mechanisms
status: Deferred
date: '2026-11-26'
questions:
- Q8
- Q12
- Q13
- Q16
- Q17
- Q18
- Q23
- Q36
- Q37
- Q39
- Q40
---

# Progressive extensibility mechanisms

## Context
The starter must support reuse and maintainability without speculative infrastructure. Relevant constraints and alternatives below.

## Accepted direction and deferred decision
The accepted policy is gradual evolution: build-time registration, deployment-wide activation initially, later configurable activation/managed installation/independent loading where feasible. Use ordinary packages, native metadata and typed registration when justified; capability-owned contribution types. The concrete protocol, manifest, registration service, versioning, activation and installation mechanisms are intentionally not decided.

## Alternatives considered
Build a complete SDK and loader upfront; no conventions; restrict all extensions permanently to build time.

## Consequences
Non-blocking for starter completion. Reopen when a concrete extension needs registration, distribution, runtime activation or isolation; establish runtime feasibility, migration/rollback, data ownership, compatibility and actual interface needs before approval. No future mechanism becomes a contract now.

## Evidence
- [Research and rationale](../research/2026-11-26-extension-feasibility.md).
