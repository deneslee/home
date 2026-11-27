---
id: ARCH-001
title: Technical foundation architecture
status: Accepted baseline with open directions
updated: '2026-11-27'
---

# Architecture

## Accepted baseline (Q1–Q41)

Reusable foundation, not a fully generic platform. Product domain remains separate. Hybrid organization: reusable technical packages plus cohesive application modules; group or extract only when real reuse, distribution, deployment or dependency isolation warrants it.

```text
apps/web/          # host, application modules, composition
packages/ui/       # reusable presentation
packages/convex/   # cohesive backend package
packages/core/     # optional; not an approved package to create now
```

Intended layout, not existing code. The cohesive Convex package and its organization are accepted ([ADR-0004](adr/0004-cohesive-convex-package.md)); its specific data authority, client integration, SSR, authentication and hosting choices are not. Optional core is conditional, not a required package. Q1–Q5, Q7, Q9–Q10, Q14, Q18–Q29. One Convex deployment per application environment initially; keep functions and internal helpers together. Use ordinary modules before local Convex Components, then distributed Components when justified. No package per backend capability.

```mermaid
flowchart TD
  A[Host application] --> U[UI package]
  A --> C[Convex package]
  A -. when justified .-> K[Minimal technical core]
```

Arrows = permitted conceptual dependency, not mandatory import or network flow. UI stays reusable and independent of backend internals; product logic stays in host/product modules. Core does not depend on host, product or concrete providers. Use explicit exports, acyclic dependencies and meaningful internal runtime seams; enforce mechanically once tools selected.

### Composition and native integrations

Use native APIs by default; direct imports for ordinary dependencies. At a genuine replacement seam use a capability-owned small behavioral contract and explicit injection; default and alternative providers obey the same contract. Host owns provider selection and environment-specific composition; cardinality decided per capability. Never silently replace a default. No general registry, DI container or universal backend abstraction. Q15, Q21–Q24, Q30–Q35, Q38. [Contracts](CONTRACTS.md).

### Accepted extension direction (policy, not implemented mechanics)

First-party and trusted third-party code only; distinct execution targets (browser, Start server, Convex, external process, pure code). Validate incompatible or unsafe selection; no claim that trusted in-process code is sandboxed. Shared workspace initially. Build-time registration first, deployment-wide initially, evolve toward runtime activation/managed installation/independent loading only where feasible. Future contribution scope includes providers, connectors, new capabilities, UI/navigation, commands and lifecycle contributions; no commitment to implement them now. Q8, Q11–Q13, Q16–Q18, Q23, Q36–Q41. [Trust ADR](adr/0007-extension-trust-boundaries.md) · [Deferred extension design](adr/0006-progressive-extensibility.md).

## Provisional direction (Q42–Q58)

| Area | Preference; not approved |
|---|---|
| Persistence and async data | Convex authoritative for app data; official Query adapter and native hooks where useful |
| Client collections | Evaluate TanStack DB selectively |
| Client state | User prefers Zustand from the beginning; React/Router/native mechanisms also relevant |
| Runtime | Selective SSR is a provisional preference, not a hosting requirement; Convex-first backend, Start for host concerns; one optimistic owner per operation; native security boundaries |
| Starter and tooling | Official Mantine template, pnpm workspaces, Vite+, latest compatible versions and lockfile |
| Auth | Convex Auth / Better Auth shortlist; Clerk and WorkOS alternatives |
| Hosting | Open; managed Convex Free candidate, Cloudflare Workers Free or Vercel Hobby candidates |
| Environments | Separate dev/prod; previews on demand; native env config with validation |

No dependency version, auth provider, deployment target, data ownership implementation or permission design finalized. [Technical review](questionnaires/technical-stack-review.md). Zero recurring initial cost and remote desktop/phone access are user requirements, not a provider choice.

## Deferred / non-blocking decisions

Actual dynamic extension mechanisms, registry, manifests, activation scope expansion, independent distribution, host protocol versioning, migration orchestration, stronger isolation and arbitrary runtime loading: defer until concrete need. See [extension feasibility](research/2026-11-26-extension-feasibility.md). No future extension mechanics are stable contracts. Core package and package grouping only if earned. Additional orchestrators (Turbo/Nx), custom sync engines and offline mechanisms are candidates to defer, not final technology decisions.

Q59–Q68 engineering/tooling proposals remain unanswered: [engineering review](questionnaires/engineering-workflow-review.md). No product model, feature, UI shell, HTML viewer or application code is in scope (Q6; later documentation-only request supersedes HTML preference).

[ADR index](adr/README.md) · [Baseline plan](plans/STARTER-BASELINE.md)
