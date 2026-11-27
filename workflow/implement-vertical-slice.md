# Implement vertical slice

## When to use
Only with separately authorized ready work and approved acceptance criteria. Not authorized by this package.

## Inputs
Approved task/spec, relevant code, contracts, ADRs, local instructions and verified commands.

## Procedure
1. Read only relevant context; verify readiness, prerequisites, scope and commands.
2. State outcome and acceptance criteria; implement smallest complete vertical path; no scope expansion.
3. Use behavior-first tests when appropriate; verify success and relevant failure paths through public interfaces. Configuration changes use appropriate checks.
4. Run actual approved local/CI checks (typecheck, lint, tests, build as applicable); record failures honestly.
5. Update docs/contract references with approved changes, prepare review notes and deviations; do not silently make decisions.

## Skills/methods to use
Implement, TDD, relevant framework skills, codebase-design and native verification tools. No assumed commands or toolchain.

## Expected output
Working authorized slice, tests, verification evidence, synchronized docs and review notes.

## Done when
Acceptance criteria verified, required checks pass, deviations surfaced and human review requested/completed.

## Escalation rule
Stop and ask the user whenever a new or changed product, architecture or contract decision is needed. Resume only within explicitly approved scope; record the choice in the appropriate artifact.
