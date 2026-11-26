---
title: Historical grilling record
kind: archive
date: '2026-11-26'
milestone: M0
---

# Grilling record — historical snapshot

2026-11-26. Q1–Q41 accepted at the close of Round 7; Q42–Q54/Q57–Q58 selected pending review; Q55–Q56 open; Q59–Q68 unanswered proposals. Q6/Q66 visualization direction superseded by later documentation approval: Markdown canonical; no HTML now. Q65 is historical; current documentation conventions approved separately. This record is archival; current decisions and work status live in their own records.

## Contents
- [Round 1 — Architectural philosophy](#round-1) (Q1–Q6)
- [Round 2 — Extensibility and foundation ambition](#round-2) (Q7–Q12)
- [Round 3 — Core and extension lifecycle](#round-3) (Q13–Q18)
- [Round 4 — Package organization and dependencies](#round-4) (Q19–Q24)
- [Round 5 — Simplification and anti-overengineering](#round-5) (Q25–Q29)
- [Round 6 — Capability interfaces and composition](#round-6) (Q30–Q35)
- [Round 7 — Extension protocol and compatibility](#round-7) (Q36–Q41)
- [Round 8 — Data and runtime architecture](#round-8) (Q42–Q49)
- [Round 9 — Starter, tooling and infrastructure](#round-9) (Q50–Q58)
- [Round 10 — Engineering workflow and quality gates](#round-10) (Q59–Q68)

## Round 1

Architectural philosophy.

### Q1

**Repository topology** · `accepted`

Monorepo from day one.

- Rationale / review: Multiple independently meaningful packages, shared workspace feedback loop.
- Alternatives / limits: Single package initially.
- Decision records: [ADR-0001](../../../adr/0001-monorepo-hybrid.md).

### Q2

**Architectural philosophy** · `accepted`

Hybrid modular architecture.

- Rationale / review: Technical foundations plus cohesive vertical modules; preserve locality.
- Alternatives / limits: Pure horizontal layers or purely vertical slices.
- Decision records: [ADR-0001](../../../adr/0001-monorepo-hybrid.md).

### Q3

**UI organization** · `accepted`

Dedicated packages/ui.

- Rationale / review: Reusable presentation foundation, independent of application and backend details.
- Alternatives / limits: UI directory within web; no UI component design now.
- Decision records: [ADR-0003](../../../adr/0003-ui-package.md).

### Q4

**Core and domain** · `accepted`

Separate technical core from product domain; physical domain package deferred.

- Rationale / review: Q10 resolves the conceptual split; Q14 minimal core. Do not create empty packages.
- Alternatives / limits: Core/domain packages upfront or a combined core.

### Q5

**Dependency enforcement** · `accepted`

Mechanical enforcement.

- Rationale / review: Explicit interfaces and runtime restrictions rather than relying only on prose.
- Alternatives / limits: Documentation-only rules; exact tools Q59 pending.
- Decision records: [ADR-0003](../../../adr/0003-ui-package.md).

### Q6

**Visual deliverables** · `accepted`

Architecture diagrams and standalone HTML architecture explorer only.

- Rationale / review: Round 2 accepted eventual shell, Round 3 user explicitly removed actual shell/UI from scope.
- Alternatives / limits: Future shell is context only; no implementation or component selection.
- Later convention: derived HTML deferred; current deliverable is Markdown only.

## Round 2

Extensibility and foundation ambition.

### Q7

**Foundation ambition** · `accepted`

Reusable foundation, evolving toward an extensible platform.

- Rationale / review: Share useful packages across applications without building a speculative platform.
- Alternatives / limits: Template-only or full platform immediately.
- Decision records: [ADR-0002](../../../adr/0002-reusable-foundation.md).

### Q8

**Plugin installation** · `accepted`

Build-time initially, runtime eventually via hybrid lifecycle.

- Rationale / review: Resolved by Q13; different execution targets need different installation mechanisms.
- Alternatives / limits: Runtime-only or universal hot loading.
- Decision records: [ADR-0006](../../../adr/0006-progressive-extensions.md).

### Q9

**Backend replaceability** · `accepted`

Selectively replaceable capabilities.

- Rationale / review: Preserve Convex transactions, reactivity and typed functions; abstract only meaningful seams.
- Alternatives / limits: Fully backend-neutral or entirely fixed backend.
- Decision records: [ADR-0004](../../../adr/0004-convex-cohesion.md).

### Q10

**Core/domain separation** · `accepted`

Separate technical core from product domain.

- Rationale / review: Keep product rules out of reusable mechanisms.
- Alternatives / limits: Combined core and domain; physical domain package not decided.
- Decision records: [ADR-0002](../../../adr/0002-reusable-foundation.md).

### Q11

**Plugin trust** · `accepted`

First-party and trusted third-party.

- Rationale / review: Reviewed executable code; no arbitrary untrusted code execution.
- Alternatives / limits: First-party only or open ecosystem.
- Decision records: [ADR-0007](../../../adr/0007-extension-trust.md).

### Q12

**Extension scope** · `accepted`

Allow alternative providers, new capabilities, data sources/connectors, UI contributions, navigation/routes, commands/actions, lifecycle contributions and explicit default replacement.

- Rationale / review: Future scope, not implementation commitment; only define contracts on evidence.
- Alternatives / limits: Do not build all contribution types now.
- Decision records: [ADR-0006](../../../adr/0006-progressive-extensions.md).

## Round 3

Core and extension lifecycle.

### Q13

**Runtime extension lifecycle** · `accepted`

Hybrid lifecycle.

- Rationale / review: Build-time registration, runtime activation, managed installation, independent loading where supported.
- Alternatives / limits: Activation only or unrestricted dynamic loading; Convex redeploy may be required.
- Decision records: [ADR-0006](../../../adr/0006-progressive-extensions.md).

### Q14

**Core responsibilities** · `accepted`

Minimal core.

- Rationale / review: Essential composition mechanisms only, when useful; capabilities remain outside.
- Alternatives / limits: Core containing all defaults; no empty core package.
- Decision records: [ADR-0002](../../../adr/0002-reusable-foundation.md).

### Q15

**Built-in providers** · `accepted`

Same interface as alternatives at replaceable seams.

- Rationale / review: Uniform behavior and contract tests where actual variation exists.
- Alternatives / limits: Special internal implementation; no requirement to wrap every dependency.
- Decision records: [ADR-0005](../../../adr/0005-provider-composition.md).

### Q16

**Execution environments** · `accepted`

Explicit execution targets.

- Rationale / review: Browser, Start server, Convex, external process or pure code; restrict imports/secrets.
- Alternatives / limits: Universal extension runtime.
- Decision records: [ADR-0006](../../../adr/0006-progressive-extensions.md).

### Q17

**Activation scope** · `accepted`

Deployment-wide initially; contextual later.

- Rationale / review: Avoid premature multi-scope dependency injection; do not assume permanent global singleton.
- Alternatives / limits: Per-user or per-context activation from day one.
- Decision records: [ADR-0006](../../../adr/0006-progressive-extensions.md).

### Q18

**Distribution** · `accepted`

Shared workspace; versioned packages later.

- Rationale / review: Reuse via public interfaces now; independent releases when consumers exist.
- Alternatives / limits: Template copy or publishing infrastructure upfront.
- Decision records: [ADR-0002](../../../adr/0002-reusable-foundation.md).

## Round 4

Package organization and dependencies.

### Q19

**Workspace organization** · `accepted`

Flat cohesive packages; grouping later.

- Rationale / review: Round 5 supersedes grouped proposal; simplify navigation and package management.
- Alternatives / limits: Flat vs categorized top-level vs grouped packages; no per-capability Convex packages.
- Decision records: [ADR-0001](../../../adr/0001-monorepo-hybrid.md).

### Q20

**Package granularity** · `accepted`

Cohesive packages with justified extraction.

- Rationale / review: Extract for real reuse, distribution, deployment, independent installation or dependency isolation.
- Alternatives / limits: Fine-grained package per internal module.
- Decision records: [ADR-0001](../../../adr/0001-monorepo-hybrid.md).

### Q21

**Contract ownership** · `accepted`

Capability-owned contracts.

- Rationale / review: Locality; no central contracts dumping ground; module can own interface without a separate package.
- Alternatives / limits: Central contracts package.
- Decision records: [ADR-0005](../../../adr/0005-provider-composition.md).

### Q22

**Composition** · `accepted`

Application-owned composition root.

- Rationale / review: Host selects implementations; core supplies only mechanisms.
- Alternatives / limits: Core-owned defaults and composition.
- Decision records: [ADR-0005](../../../adr/0005-provider-composition.md).

### Q23

**Multi-environment extension organization** · `accepted`

Hybrid entry points and packages.

- Rationale / review: Separate execution targets; split physical packages when deployment/dependency isolation requires it.
- Alternatives / limits: One package per runtime or always one package.
- Decision records: [ADR-0006](../../../adr/0006-progressive-extensions.md).

### Q24

**Public interfaces** · `accepted`

Explicit exports and acyclic dependencies.

- Rationale / review: Prevent private deep imports and circular workspace dependencies.
- Alternatives / limits: Unrestricted convention-based imports.
- Decision records: [ADR-0001](../../../adr/0001-monorepo-hybrid.md), [ADR-0003](../../../adr/0003-ui-package.md).

## Round 5

Simplification and anti-overengineering.

### Q25

**Convex organization** · `accepted`

One cohesive packages/convex.

- Rationale / review: One deployment per application environment initially; functions and consumer-facing integration can coexist with explicit exports.
- Alternatives / limits: search-convex/storage-convex fragmentation.
- Decision records: [ADR-0004](../../../adr/0004-convex-cohesion.md).

### Q26

**Abstraction timing** · `accepted`

Introduce abstractions on evidence.

- Rationale / review: Deletion test, actual variation or explicit replacement requirement; design for change without speculative contracts.
- Alternatives / limits: Generalize everything upfront.
- Decision records: [ADR-0002](../../../adr/0002-reusable-foundation.md).

### Q27

**Convex modularity** · `accepted`

Ordinary modules → local Components → distributed Components.

- Rationale / review: Use framework-native isolation only when ordinary modules insufficient.
- Alternatives / limits: Components by default; deployment still required.
- Decision records: [ADR-0004](../../../adr/0004-convex-cohesion.md).

### Q28

**Internal enforcement** · `accepted`

Enforce meaningful internal seams.

- Rationale / review: Browser/server restrictions even inside one package; no elaborate rule for every folder.
- Alternatives / limits: Workspace-only restrictions.
- Decision records: [ADR-0001](../../../adr/0001-monorepo-hybrid.md).

### Q29

**Agent simplicity** · `accepted`

Combined Pocock, Karpathy Guidelines, KISS/YAGNI/AHA and native guidance.

- Rationale / review: Direct before indirect; module before package; test behavior.
- Alternatives / limits: Single methodology or large mandatory process.
- Decision records: [ADR-0002](../../../adr/0002-reusable-foundation.md).

## Round 6

Capability interfaces and composition.

### Q30

**Abstraction scope** · `accepted`

Selective abstraction; native APIs by default.

- Rationale / review: Use framework capabilities directly, replace only at deliberate seams.
- Alternatives / limits: Custom interface for every dependency.
- Decision records: [ADR-0002](../../../adr/0002-reusable-foundation.md), [ADR-0004](../../../adr/0004-convex-cohesion.md).

### Q31

**Dependency injection** · `accepted`

Direct imports + explicit injection; registry later.

- Rationale / review: Keep wiring understandable; introduce registry when discovery/activation requires it.
- Alternatives / limits: Global registry or DI framework immediately.
- Decision records: [ADR-0002](../../../adr/0002-reusable-foundation.md), [ADR-0005](../../../adr/0005-provider-composition.md).

### Q32

**Provider contracts** · `accepted`

Small common contract + explicit optional capabilities.

- Rationale / review: Define behavioral guarantees, not only types; avoid lowest-common-denominator or giant optional interfaces.
- Alternatives / limits: Universal interface or provider-specific everywhere.
- Decision records: [ADR-0005](../../../adr/0005-provider-composition.md).

### Q33

**Composition environments** · `accepted`

Environment-specific composition points.

- Rationale / review: Share safe configuration definitions if appropriate; no global mixed-runtime registry.
- Alternatives / limits: Single universal composition point.
- Decision records: [ADR-0005](../../../adr/0005-provider-composition.md).

### Q34

**Provider cardinality** · `accepted`

Single or multiple decided per capability.

- Rationale / review: Search default can be single; connectors may be many; examples only.
- Alternatives / limits: Universal single or multiple policy.
- Decision records: [ADR-0005](../../../adr/0005-provider-composition.md).

### Q35

**Replacement/conflicts** · `accepted`

Explicit replacement and compatibility validation.

- Rationale / review: Installation != activation != default selection; reject incompatible/missing required providers, avoid unsafe fallback.
- Alternatives / limits: Automatic replacement on installation.
- Decision records: [ADR-0005](../../../adr/0005-provider-composition.md).

## Round 7

Extension protocol and compatibility.

### Q36

**Extension protocol** · `accepted`

Minimal conventions, evolving protocol.

- Rationale / review: Identity, contribution ownership, execution and explicit registration; actual interfaces only when needed.
- Alternatives / limits: Comprehensive SDK upfront or no conventions.
- Decision records: [ADR-0006](../../../adr/0006-progressive-extensions.md).

### Q37

**Metadata/manifests** · `accepted`

Native package metadata and typed registration first; declarative manifest when needed.

- Rationale / review: One authoritative source per field; metadata inspection without executing code later.
- Alternatives / limits: JSON manifests upfront or TS-only indefinitely.
- Decision records: [ADR-0006](../../../adr/0006-progressive-extensions.md).

### Q38

**Contribution ownership** · `accepted`

Decentralized capability-owned contribution interfaces.

- Rationale / review: Core does not know every category; relevant host/capability defines validity.
- Alternatives / limits: Centralized protocol for all contributions.
- Decision records: [ADR-0005](../../../adr/0005-provider-composition.md).

### Q39

**Extension lifecycle** · `accepted`

Progressive mechanisms on demand.

- Rationale / review: Discover, validate, install, configure, activate, deactivate, uninstall distinct; removal must not silently delete data.
- Alternatives / limits: Full lifecycle engine upfront or build-time only.
- Decision records: [ADR-0006](../../../adr/0006-progressive-extensions.md).

### Q40

**Versioning/compatibility** · `accepted`

Native package versioning first, protocol compatibility later.

- Rationale / review: Workspace checks and lockfile now; semver/ranges and contract tests as distribution requires; schema migrations separate.
- Alternatives / limits: Independent protocol versions upfront.
- Decision records: [ADR-0006](../../../adr/0006-progressive-extensions.md).

### Q41

**Extension security/failure** · `accepted`

Explicit policies, native security, stronger isolation on demand.

- Rationale / review: Reject incompatible or unsafe activation; optional contribution can fail separately when feasible; trusted same-process code not sandboxed.
- Alternatives / limits: Custom sandbox/permission framework upfront or trust without policies.
- Decision records: [ADR-0007](../../../adr/0007-extension-trust.md).

## Round 8

Data and runtime architecture.

### Q42

**Data ownership** · `pending-review`

Convex authoritative for application-owned data; explicit authority per source.

- Rationale / review: External systems may own their records; indexes/caches are projections. Verify sync semantics.
- Alternatives / limits: Convex owns everything or backend-neutral ownership.
- Decision records: [ADR-0008](../../../adr/0008-data-ownership.md).

### Q43

**Convex + Query** · `pending-review`

Official Query integration + native Convex hooks where appropriate.

- Rationale / review: SSR/prefetch and native pagination; no routine invalidation of live queries. Verify versions, cache and subscriptions.
- Alternatives / limits: Native hooks only or Query exclusively.
- Decision records: [ADR-0008](../../../adr/0008-data-ownership.md).

### Q44

**TanStack DB** · `pending-review`

Evaluate early; adopt selectively on evidence.

- Rationale / review: Check collection identity, sync, auth cleanup, optimistic rollback, SSR, query scope/memory, integration.
- Alternatives / limits: Mandatory everywhere or defer entirely.
- Decision records: [ADR-0008](../../../adr/0008-data-ownership.md).

### Q45

**State management** · `pending-review`

Include Zustand from the beginning.

- Rationale / review: User preference differs from assistant recommendation; verify cross-component state and SSR store lifecycle; no duplicate server data.
- Alternatives / limits: Assistant recommended native state first, add store on evidence.
- Decision records: [ADR-0009](../../../adr/0009-runtime-data.md).

### Q46

**Rendering** · `pending-review`

Selective SSR, retaining Start capabilities.

- Rationale / review: Request-isolated authenticated SSR; choose per route; loaders when useful.
- Alternatives / limits: SSR everywhere or SPA-first.
- Decision records: [ADR-0009](../../../adr/0009-runtime-data.md).

### Q47

**Backend execution** · `pending-review`

Convex-first backend; Start server for host-specific work.

- Rationale / review: Convex queries/mutations/actions; Start handles SSR and request-specific work. Avoid redundant proxy.
- Alternatives / limits: Start as primary orchestration or generic backend abstraction.
- Decision records: [ADR-0009](../../../adr/0009-runtime-data.md).

### Q48

**Optimistic updates** · `pending-review`

One optimistic owner per operation; no optimism by default.

- Rationale / review: Prevent double updates and rollback conflicts; client transactions not backend atomicity.
- Alternatives / limits: Convex-only or DB-only optimism.
- Decision records: [ADR-0008](../../../adr/0008-data-ownership.md).

### Q49

**Runtime/API boundaries** · `pending-review`

Framework-native boundaries, explicit exports, backend authorization.

- Rationale / review: Validate public function inputs, authorization on backend, internal functions private; secrets server-only.
- Alternatives / limits: Universal data access/API layer.
- Decision records: [ADR-0009](../../../adr/0009-runtime-data.md).

## Round 9

Starter, tooling and infrastructure.

### Q50

**Primary starter** · `pending-review`

Official Mantine template + selective integration references.

- Rationale / review: Verify template revision, Yarn-to-pnpm translation and dependency compatibility; do not merge repos.
- Alternatives / limits: Convex-first or TanStack starter.
- Decision records: [ADR-0010](../../../adr/0010-starter-toolchain.md).

### Q51

**Package manager** · `pending-review`

pnpm workspaces.

- Rationale / review: One lockfile and declared dependencies; validate migration from starter.
- Alternatives / limits: Yarn or Bun.
- Decision records: [ADR-0010](../../../adr/0010-starter-toolchain.md).

### Q52

**Tooling/orchestration** · `pending-review`

Vite+ first; defer Turborepo and Nx.

- Rationale / review: Check persistent dev tasks, cache correctness, codegen and CI; keep ordinary scripts.
- Alternatives / limits: Vite+ with Turbo/Nx or standalone Vite/Oxc.
- Decision records: [ADR-0010](../../../adr/0010-starter-toolchain.md).

### Q53

**Version policy** · `pending-review`

Latest compatible releases + reproducible lockfile.

- Rationale / review: Pin Node/package manager; check peers, prereleases and related package upgrades.
- Alternatives / limits: Stable only or blindly latest.
- Decision records: [ADR-0010](../../../adr/0010-starter-toolchain.md).

### Q54

**Authentication** · `pending-review`

Shortlist Convex Auth and Better Auth; retain Clerk and WorkOS.

- Rationale / review: Compare identity ownership, security, SSR, migration, costs and maturity; no provider selected.
- Alternatives / limits: Single preferred provider now.
- Decision records: [ADR-0011](../../../adr/0011-identity.md).

### Q55

**Convex hosting** · `open`

Explore further; managed Convex Free candidate.

- Rationale / review: Zero recurring cost, one user, remote mobile access; check hard limits, billing and self-hosting burden.
- Alternatives / limits: Managed Free vs local dev/self-hosted; no final choice.
- Decision records: [ADR-0012](../../../adr/0012-zero-cost-hosting.md).

### Q56

**Frontend hosting** · `open`

Explore further; Cloudflare Workers Free or Vercel Hobby candidates.

- Rationale / review: Zero recurring cost; phone browser; verify runtime, auth, limits and Student Pack alternatives.
- Alternatives / limits: Node-compatible baseline not accepted; Azure only if cost-free.
- Decision records: [ADR-0012](../../../adr/0012-zero-cost-hosting.md).

### Q57

**Environments** · `pending-review`

Separate development and production; previews on demand.

- Rationale / review: Avoid production credentials/data in dev; verify deployment options/free limits.
- Alternatives / limits: Staging upfront or local-only.
- Decision records: [ADR-0013](../../../adr/0013-environment-isolation.md).

### Q58

**Configuration/secrets** · `pending-review`

Native environment config with validation.

- Rationale / review: Public vs private variables; per-runtime ownership; no central config service.
- Alternatives / limits: Centralized abstraction.
- Decision records: [ADR-0013](../../../adr/0013-environment-isolation.md).

## Round 10

Engineering workflow and quality gates.

### Q59

**Architecture enforcement tooling** · `proposed`

Native enforcement first; evaluate dependency-cruiser.

- Rationale / review: Oxlint, exports, TS, Start/Convex native rules; graph validation only where needed.
- Alternatives / limits: dependency-cruiser immediately or native-only.

### Q60

**Testing** · `proposed`

Vitest + convex-test + Testing Library + focused Playwright.

- Rationale / review: Test module interfaces; real local backend for higher-fidelity verification; no arbitrary coverage threshold.
- Alternatives / limits: Minimal tests or comprehensive setup upfront.

### Q61

**Development methodology** · `proposed`

Behavior-first TDD for meaningful logic; flexible checks elsewhere.

- Rationale / review: Small vertical slices, red/green/refactor; config/prototypes use appropriate verification.
- Alternatives / limits: Strict TDD for every change or implementation-first.

### Q62

**CI/quality gates** · `proposed`

GitHub Actions with lean mandatory quality gates.

- Rationale / review: Repro install, format, lint, typecheck, boundary checks, tests, build, codegen checks; align local/CI.
- Alternatives / limits: Comprehensive CI/CD or local only.

### Q63

**Development commands** · `proposed`

Stable scripts backed by Vite+ and native tools.

- Rationale / review: Predictable dev/check/test/build/format/verify concepts, not final script definitions.
- Alternatives / limits: Direct vp commands or custom task interface.

### Q64

**Agent skills** · `proposed`

Layered project, engineering, framework guidance; skills on demand.

- Rationale / review: Only relevant skills/plugins per task; project decisions govern; concise scoped instructions.
- Alternatives / limits: Pocock-only or central instruction dump.

### Q65

**Documentation architecture** · `proposed`

Markdown-first, selective ADRs, links and lazy documentation.

- Rationale / review: No speculative product glossary; user now requires granular navigation and metadata as additional deliverables.
- Alternatives / limits: Comprehensive formal docs or README only.
- Later convention: canonical milestone-oriented structure approved; no duplicate root registers.

### Q66

**Visualization** · `proposed`

Mermaid + standalone interactive HTML; generated graph later.

- Rationale / review: Small diagrams; intended architecture vs actual imports; user requests HTML now, exact chat UI code unavailable.
- Alternatives / limits: Generated graph upfront or Markdown-only.
- Later convention: derived HTML deferred; current deliverable is Markdown only.

### Q67

**Git workflow** · `proposed`

Lightweight solo developer and AI workflow.

- Rationale / review: Small cohesive changes, short-lived branches where useful; preserve superseded ADRs.
- Alternatives / limits: Formal PR workflow or GitFlow.

### Q68

**Foundation acceptance** · `proposed`

Narrow end-to-end technical validation before product planning.

- Rationale / review: Disposable test data; verify reproducibility, SSR, auth, reactivity, boundaries, costs and access.
- Alternatives / limits: Comprehensive infrastructure upfront or validate with product.
