---
id: Q-2026-11-27-engineering-workflow-review
title: Engineering workflow review
status: Open
date: '2026-11-27'
owner: user
---



# Engineering workflow review

Original Round 10 was not submitted. All ten recommendations are unanswered. Subsequent documentation instructions already settle this package’s organization and exclude HTML; do not infer acceptance of a broader engineering workflow from that approval.

Answer per question: confirm, choose alternative, revise, or explicitly defer. State rationale and evidence; record consequential approved decisions as ADRs. Keep unapproved items open.

## Q59
**Architecture enforcement — Unanswered.** Recommendation: Native tools first; evaluate dependency-cruiser. Alternatives: Graph tooling upfront / native only. [Evidence / review](../research/2026-11-26-enforcement-testing-ci.md).

Answer: pending.

## Q60
**Testing — Unanswered.** Recommendation: Vitest + convex-test + Testing Library + focused Playwright. Alternatives: Minimal Vitest/convex-test / comprehensive infrastructure. [Evidence / review](../research/2026-11-26-enforcement-testing-ci.md).

Answer: pending.

## Q61
**Methodology — Unanswered.** Recommendation: Behavior-first TDD for meaningful logic; flexible verification elsewhere. Alternatives: Strict TDD / implementation-first. [Evidence / review](../research/2026-11-26-enforcement-testing-ci.md).

Answer: pending.

## Q62
**CI — Unanswered.** Recommendation: GitHub Actions with lean mandatory quality gates. Alternatives: Comprehensive CI/CD / local-first. [Evidence / review](../research/2026-11-26-enforcement-testing-ci.md).

Answer: pending.

## Q63
**Commands — Unanswered.** Recommendation: Stable package scripts backed by Vite+ and native tools. Alternatives: Direct Vite+ commands / custom interface. [Evidence / review](../research/2026-11-26-starter-and-toolchain.md).

Answer: pending.

## Q64
**Agent skills — Unanswered.** Recommendation: Layered project, engineering and framework guidance; skills on demand. Alternatives: Pocock primarily / centralized instructions. [Evidence / review](../research/2026-11-26-documentation-practices.md). Latest requirement: scope skills per task; nested instructions later; exact agent setup undecided.

Answer: pending.

## Q65
**Documentation — Unanswered.** Recommendation: Markdown-first, selective ADRs, linked and lazy documentation. Alternatives: Comprehensive formal docs / minimal instructions. [Evidence / review](../research/2026-11-26-documentation-practices.md). Latest approved starter artifact layout governs now; broader engineering practice remains for review.

Answer: pending.

## Q66
**Visualization — Unanswered.** Recommendation: Mermaid + standalone HTML explorer; generated graphs later (original proposal). Alternatives: Mermaid only / HTML plus graph tooling upfront. [Evidence / review](../research/2026-11-26-documentation-practices.md). Latest explicit instruction: no HTML in this package; future generated visualization remains undecided.

Answer: pending.

## Q67
**Git workflow — Unanswered.** Recommendation: Lightweight solo-developer and AI workflow. Alternatives: Formal PR workflow / GitFlow. [Evidence / review](../research/2026-11-26-enforcement-testing-ci.md).

Answer: pending.

## Q68
**Acceptance — Unanswered.** Recommendation: Narrow end-to-end technical validation before product planning. Alternatives: Comprehensive infrastructure upfront / validate with product. [Evidence / review](../research/2026-11-26-enforcement-testing-ci.md). User requires reusable technical foundation before product planning; exact verification baseline not approved.

Answer: pending.

## Outcome
Record answers here; update [baseline plan](../plans/STARTER-BASELINE.md) and relevant architecture/ADRs only after explicit approval. Archive after resolution; do not preserve duplicated decision content.
