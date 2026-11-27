# Specify vertical slice

## When to use
Later, when an authorized foundation change or product slice is too ambiguous for direct implementation and blocking decisions are resolved. No spec in current package.

## Inputs
Approved intent or starter goal, relevant contracts/ADRs, acceptance criteria, evidence and implementation scope.

## Procedure
1. Confirm a single independently valuable/verifiable outcome and explicit non-goals; split unrelated outcomes.
2. Use requirements-first for observable behavior or design-first for a technical constraint; ask about residual ambiguity.
3. In the future authorized workspace, specify requirements, design (boundaries, data, contracts, auth/errors/loading/empty states where relevant) and tasks. Use `requirements.md`, `design.md`, `tasks.md` per approved slice; no speculative specs.
4. Tasks are vertical slices, not horizontal layer assignments unless independently verifiable. Include dependencies, acceptance criteria and verification; human tasks marked as such.
5. Seek explicit approval before implementation; update contracts/ADRs only when choices approved.

## Skills/methods to use
Grill-with-docs, codebase-design, to-spec, to-tickets; research or prototype only to resolve uncertainty. Verify tracker publishing paths before use.

## Expected output
Future approved slice specification and ready tasks in the authorized workspace, not this starter ZIP.

## Done when
Observable acceptance criteria, known boundaries/risks, resolved blocking choices and user approval.

## Escalation rule
Stop and ask the user whenever a new or changed product, architecture or contract decision is needed. Resume only within explicitly approved scope; record the choice in the appropriate artifact.
