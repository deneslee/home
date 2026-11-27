---
id: ADR-0007
title: Extension trust boundaries
status: Accepted
date: '2026-11-26'
questions:
- Q11
- Q16
- Q35
- Q41
---

# Extension trust boundaries

## Context
The starter must support reuse and maintainability without speculative infrastructure. Relevant constraints and alternatives below.

## Decision
Accept first-party and trusted third-party executable code only; no arbitrary untrusted extensions. Respect explicit execution targets and native security boundaries. Incompatible required providers must fail clearly; optional failures may be isolated where feasible. No implicit default replacement or silent security-changing fallback.

## Alternatives considered
Open arbitrary third-party execution; immediate custom permission system or sandbox; trust alone without failure policies.

## Consequences
Trusted code is not necessarily safe or reliable, nor sandboxed by default. Concrete permission, validation, isolation, migration and failure mechanisms remain undecided; do not build them until needed.

## Evidence
- [Research and rationale](../research/2026-11-26-extension-feasibility.md).
