---
id: STARTER-BASELINE
title: Starter baseline
status: Draft
updated: '2026-11-27'
---

# Starter baseline

## Objective
Reusable technical foundation, independently validated before any product work. One initial user; zero recurring hosting cost; remote desktop and phone browser access. Student Developer Pack available according to user; Azure only if no cost. No paid fallback authorized.

## Included scope
Accepted architecture and contracts; focused research and human review; future starter selection, workspace, runtime/data/auth integration, native boundaries, tooling, tests/CI, scoped agent guidance, remote access and disposable technical verification. No current implementation authorization.

## Explicitly excluded scope
Product PRD, glossary/domain model, product roadmap/milestones, features/specs, actual UI shell/components, native mobile app, HTML visualization, speculative extensibility infrastructure, production data. No repo initialization, cloning, installs or deployments in this documentation package.

## Ordered checklist
Required items gate completion. “Blocked” means unresolved decision or prerequisite, not a completed approval. Items 1–3 (including 1a) are planning; items 4–9 require separate authorization. Planning-agent configuration changes also require approval, but not implementation authorization or resolution of Q64.

| Order | Work | Class / state | Evidence or gate |
|---|---|---|---|
| 1 | Review accepted architecture and initial research | Required — captured; verify understanding | [Architecture](../ARCHITECTURE.md), [ADRs](../adr/README.md) |
| 1a | Onboard planning agents only | Planning preparation — approval required for changes; not a hard dependency if existing skills work | [Planning onboarding](../../workflow/README.md#planning-agent-onboarding-now); verify research, grilling and decision routing without code or new tracker files |
| 2 | Focused research by topic below | Required — open | Each required research record narrowed or concluded with cited evidence |
| 3 | Resolve blocking decisions; agree verification scope | Required — blocked by 2 and human answers | [Stack review](../questionnaires/technical-stack-review.md), [engineering review](../questionnaires/engineering-workflow-review.md) |
| 4 | Approve starter baseline and implementation authorization | Required — blocked by 3 | Explicit approval; no foundation spec created now |
| 5 | Establish repository from approved starter, pinned compatible dependencies and workspace | Required — blocked by 4, Q50–Q53 | Reproducible install/start/build; no template merging |
| 6 | Establish data/runtime/auth and configuration boundaries | Required — blocked by 4, Q42–Q49/Q54/Q57–Q58 | Verified minimal disposable read/write, reactivity and request isolation according to approved choices |
| 7 | Establish verification tooling and coding-agent scoped instructions | Required — blocked by 4, Q59–Q64/Q67–Q68 | Actual commands, mechanical boundary checks, selected tests/CI; see future scoped onboarding below |
| 8 | Verify remote desktop/phone access with approved zero-cost deployment | Required — blocked by Q55–Q58, 5–7 | Authenticated access; dated quota/eligibility and no paid fallback |
| 9 | Review baseline and archive temporary planning | Required — blocked by 5–8 | All applicable exit criteria evidenced; human review |
| — | Extension registry, SDK, manifests, managed installation, independent loading, permission system | Deferred / non-blocking | [ADR-0006](../adr/0006-progressive-extensibility.md); actual extension requirement triggers review |
| — | Extra orchestration, offline sync, package grouping, visual explorer | Deferred / non-blocking candidates | Revisit on evidence; no dependency or implementation commitment |

## Open technical decisions / research routing

Run independent starter and hosting research first. Integration review follows starter/version evidence; authentication and hosting constrain SSR; enforcement/testing follows selected toolchain. This order is a recommendation, not an external tracker.

| Research (status) | Decisions | Needed before |
|---|---|---|
| [Starter/toolchain](../research/2026-11-26-starter-and-toolchain.md) — Open | Q50–Q53, Q63 | Install / scripts |
| [Convex integration](../research/2026-11-26-convex-integration.md) — Open | Q42–Q44, Q47–Q49 | Data/runtime integration |
| [TanStack/Zustand](../research/2026-11-26-tanstack-and-zustand.md) — Open | Q45–Q46, Q49 | SSR/state integration |
| [Authentication](../research/2026-11-26-authentication.md) — Open | Q54 | Identity/authorization |
| [Hosting/environments](../research/2026-11-26-hosting-and-environments.md) — Open | Q55–Q58 | Zero-cost deployment and config |
| [Enforcement/testing/CI](../research/2026-11-26-enforcement-testing-ci.md) — Open | Q59–Q63, Q67–Q68 | Verification gates |
| [Documentation practices](../research/2026-11-26-documentation-practices.md) — Concluded for this package | Q64–Q66 remain unanswered as wider engineering choices | Scoped onboarding; confirm what is required |
| [Extension feasibility](../research/2026-11-26-extension-feasibility.md) — Open, non-blocking | Concrete future mechanics | No baseline dependency |

[Monorepo patterns](../research/2026-11-26-monorepo-patterns.md) and [simplicity principles](../research/2026-11-26-simplicity-principles.md) are concluded evidence for accepted architecture. Open research does not approve any recommendation. User may explicitly defer nonessential choices; do not silently treat an unresolved blocking choice as ready.

## Agent onboarding boundary
Planning now: use already available research, grilling, questionnaire, ADR and decision-mapping skills for the authorized task. Read-only inspection and research need not wait for Q64. Separately approve any setup/configuration writes, installations or skill changes; use [planning onboarding](../../workflow/README.md#planning-agent-onboarding-now). This narrow setup does not settle Q64 or approve implementation.

## Future scoped onboarding
After baseline approval, implementation authorization, and once actual repository structure exists: root instructions cover global invariants; nested `apps/web/AGENTS.md` owns host/routing/composition, `packages/ui/AGENTS.md` presentation/export boundaries, `packages/convex/AGENTS.md` backend runtime and approved checks, optional `packages/core/AGENTS.md` pure mechanisms. Each local file: owns/excludes, allowed imports/public contracts, local verified commands, acceptance checks, relevant skill pointers and escalation. No nested files created now. Test a fresh scoped session with local guidance + relevant public contract + minimal global rules; verify cross-package integration. Actual client instruction discovery and custom tracker behavior require smoke tests; see [workflow routing](../../workflow/README.md).

## Exit criteria (proposed verification, not yet approved or passed)

- [ ] Blocking decisions explicitly resolved; accepted architecture/contracts synchronized; deferred items recorded separately.
- [ ] Fresh authorized checkout installs, runs locally and builds using documented verified commands and pinned compatible versions.
- [ ] Minimal disposable technical flow demonstrates selected data/auth/SSR/reactivity behavior, authorization failure paths and state isolation; no product domain.
- [ ] Mechanical package/runtime boundary checks and approved test/CI gates pass.
- [ ] Remote desktop/phone access proven under approved zero-recurring-cost terms; quota exhaustion behavior understood.
- [ ] Scoped instructions sufficient for local work; no unnecessary skill/context loading; cross-package checks pass.
- [ ] Human review confirms reusable baseline; temporary artifacts moved out with links preserved.

## References
[Contracts](../CONTRACTS.md) · [Architecture](../ARCHITECTURE.md) · [ADR index](../adr/README.md) · [Baseline workflow](../../workflow/establish-starter-baseline.md) · [Research workflow](../../workflow/research-open-question.md) · [Decision mapping](../../workflow/map-and-resolve-decisions.md) · [Review](../../workflow/review-and-retro.md).
