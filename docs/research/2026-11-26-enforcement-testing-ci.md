---
id: RES-2026-11-26-enforcement-testing-ci
title: Enforcement, testing and CI
status: Open
date: '2026-11-26'
---

# Enforcement, testing and CI


## Question / decision informed
[Q59–Q64](../questionnaires/engineering-workflow-review.md#q59), [Q67–Q68](../questionnaires/engineering-workflow-review.md#q67). All unanswered. Mechanical enforcement itself already accepted (Q5/Q28); choice of tools is not.

## Findings
- [Oxlint](https://oxc.rs/docs/guide/usage/linter.html), [Start import protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection), package exports and TypeScript may cover simple boundaries. [dependency-cruiser](https://github.com/sverweij/dependency-cruiser) can evaluate import graphs, forbidden dependencies and cycles; assess need before adding.
- [Convex testing](https://docs.convex.dev/testing/convex-test): simulated backend tests; real local backend useful for fidelity. [Vitest](https://vitest.dev/), [Testing Library](https://testing-library.com/), [Playwright](https://playwright.dev/): candidate module, UI behavior and focused browser checks.
- [GitHub Actions](https://docs.github.com/en/actions) candidate CI; align local and CI checks. [Pocock TDD](https://github.com/mattpocock/skills/tree/main/skills/engineering/tdd): small behavior-first slices, flexible verification for config and experiments.

## Options / recommendation (unanswered)
Native checks first; evaluate graph tooling where missing. Lean Vitest/convex-test/Testing Library + focused E2E; no arbitrary coverage target. GitHub Actions with install, lint/format, typecheck, boundary checks, tests, build, generated API consistency. Stable package scripts or direct Vite+ commands after evaluation; lightweight Git. No configuration or commands finalized.

## Follow-up and limitations
After version/runtime research, compare tool coverage, codegen behavior, cache safety, CI reproducibility and actual local commands. Verify quality checks and auth failure paths during authorized validation. Use Pocock codebase-design/TDD, official tool docs, Exa/GitHub; no CI files or tests created now.
