---
id: ADR-0001
title: Hybrid monorepo
status: Accepted
date: '2026-11-26'
questions:
- Q1
- Q2
- Q5
- Q19
- Q20
- Q24
- Q28
---

# Hybrid monorepo

## Context
The starter must support reuse and maintainability without speculative infrastructure. Relevant constraints and alternatives below.

## Decision
Use a monorepo from day one, with flat cohesive packages and hybrid organization: technical foundations alongside cohesive application modules. Explicit exports, acyclic dependencies and mechanical checks protect meaningful internal and package seams. Group packages later if complexity warrants it.

## Alternatives considered
Single package initially; layered-only structure; package per capability or grouped workspace upfront.

## Consequences
Shared tooling and reuse without unnecessary package proliferation; mechanical check tooling still undecided.

## Evidence
- [Research and rationale](../research/2026-11-26-monorepo-patterns.md).
