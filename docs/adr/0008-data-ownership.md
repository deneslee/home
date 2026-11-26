---
id: ADR-0008
title: Authoritative data and reactive client integration
status: proposed
questions:
- Q42
- Q43
- Q44
- Q48
date: '2026-11-26'
blocked_by:
- R02
---

# Authoritative data and reactive client integration

Prefer Convex as authority for application data, official Query adapter and selective TanStack DB evaluation; one optimistic owner per operation. This avoids duplicate caches and competing write semantics.

**Consequences:** Selected preferences pending research; adapter/version and transaction semantics untested.

**Decision:** Not approved; selected preference pending human review.

## Evidence
- [R02 — Convex architecture and Query/DB integration](../planning/milestones/M1-technical-research/R02-convex-integration.md) (planned/deferred; not completed evidence)

Historical selections: [Q42](../planning/archive/M0/grilling-record.md#q42), [Q43](../planning/archive/M0/grilling-record.md#q43), [Q44](../planning/archive/M0/grilling-record.md#q44), [Q48](../planning/archive/M0/grilling-record.md#q48).
