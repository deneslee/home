---
id: ADR-0005
title: Provider composition and contract ownership
status: Accepted
date: '2026-11-26'
questions:
- Q15
- Q21
- Q22
- Q23
- Q30
- Q31
- Q32
- Q33
- Q34
- Q35
- Q38
---

# Provider composition and contract ownership

## Context
The starter must support reuse and maintainability without speculative infrastructure. Relevant constraints and alternatives below.

## Decision
Capability/host module owns its contract; the application owns concrete provider selection and environment-specific composition. Use direct imports or explicit injection; default and alternative providers share a small behavioral interface at an actual replacement seam. Optional/provider-specific features remain explicit. Cardinality varies per capability; replacement must be explicit and compatible.

## Alternatives considered
Central contracts/core-owned defaults; universal DI/registry; universal interfaces; automatic replacement.

## Consequences
No registry or DI framework by default. Interfaces introduced only on evidence; no concrete provider API is approved.

## Evidence
- [Research and rationale](../research/2026-11-26-simplicity-principles.md).
