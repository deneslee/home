---
id: ADR-0004
title: Cohesive Convex package
status: Accepted
date: '2026-11-26'
questions:
- Q9
- Q25
- Q27
- Q28
- Q30
---

# Cohesive Convex package

## Context
The starter must support reuse and maintainability without speculative infrastructure. Relevant constraints and alternatives below.

## Decision
Use one cohesive `packages/convex`, initially one deployment per application environment. Prefer ordinary TypeScript modules, then local Components, then distributed Components when isolation or distribution warrants them. Preserve native Convex functionality; replace only selected capabilities.

## Alternatives considered
Split search/storage/etc. into separate Convex packages; fully backend-neutral wrapper; Components for every module.

## Consequences
Fewer packages; real seams still enforced. Data ownership, versions, deployment provider and integration mechanics remain provisional.

## Evidence
- [Research and rationale](../research/2026-11-26-monorepo-patterns.md).
