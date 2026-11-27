---
id: CONTRACTS-001
title: Accepted architectural contracts
status: Accepted rules only
updated: '2026-11-27'
---

# Contracts

Only settled, reviewable architectural constraints. No code or automated enforcement exists yet; these rules apply to future changes and can be checked against their import graph and public interfaces. No concrete data schema, function signature, API, permission model or extension protocol is approved.

| Rule | Review / enforcement target |
|---|---|
| Public package interfaces explicit; no private deep imports or cycles (Q5, Q24, Q28) | Check declared exports and dependency graph; enforce mechanically after tool selection. |
| Generic UI owns presentation, not product rules or backend implementation (Q3, Q10) | UI must not import host/product modules or Convex internals. |
| Technical core distinct from product domain; create only when justified (Q10, Q14) | If present, core does not import host/product or concrete providers. |
| One cohesive Convex package; internal modules before package/component extraction (Q25, Q27) | Review proposed splits for actual need. |
| Native APIs by default; only genuine seams receive capability-owned contracts (Q21, Q26, Q30–Q32, Q38) | Do not require generic wrappers; contract specifies behavior as well as types when a seam is introduced. |
| Host owns composition/selection; explicit execution targets (Q16, Q22, Q23, Q33) | No accidental cross-runtime imports or core-owned concrete selection; separate runtime entry points where needed. |
| Default and alternative implementations use the same contract at deliberate replacement seams; cardinality per capability (Q15, Q34–Q35) | Reject implicit replacement and incompatible selection; do not add provider machinery merely to satisfy this rule. |

**Change boundary:** any change to these rules or public compatibility assumptions requires explicit user approval; consequential changes recorded as ADRs. [Accepted ADRs](adr/README.md). The pending data authority, SSR, authorization implementation and state ownership decisions belong to [technical review](questionnaires/technical-stack-review.md), not this file.
