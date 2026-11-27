---
id: ADR-0002
title: Minimal technical core
status: Accepted
date: '2026-11-26'
questions:
- Q4
- Q7
- Q10
- Q14
- Q18
- Q26
- Q29
- Q30
- Q31
---

# Minimal technical core

## Context
The starter must support reuse and maintainability without speculative infrastructure. Relevant constraints and alternatives below.

## Decision
Build a reusable foundation rather than a speculative platform. Distinguish technical composition mechanisms from future product domain rules. Create core only when a real mechanism warrants it; start with native APIs and direct dependencies, extract on evidence.

## Alternatives considered
Template-only; generic core containing all defaults and product logic; abstractions upfront.

## Consequences
No empty core/domain package or universal abstraction; distribution and generalization require real consumers.

## Evidence
- [Research and rationale](../research/2026-11-26-simplicity-principles.md).
