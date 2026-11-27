---
id: ADR-0003
title: Independent reusable UI package
status: Accepted
date: '2026-11-26'
questions:
- Q3
- Q5
- Q6
- Q24
---

# Independent reusable UI package

## Context
The starter must support reuse and maintainability without speculative infrastructure. Relevant constraints and alternatives below.

## Decision
Keep reusable presentation in `packages/ui`, distinct from host composition, product logic and backend internals. Explicit interfaces preserve reuse. Actual UI shell, component selection and product UI are excluded.

## Alternatives considered
Keep all UI within the host; mix presentation and backend details.

## Consequences
A package boundary is justified by reuse and separation; no actual UI design or implementation authorized.

## Evidence
- [Research and rationale](../research/2026-11-26-monorepo-patterns.md).
