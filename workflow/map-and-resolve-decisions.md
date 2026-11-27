# Map and resolve decisions

## When to use
Multiple interdependent unknowns prevent a coherent plan or ready task.

## Inputs
Current goal, constraints, relevant accepted decisions, existing research and human questions. For starter use [baseline plan](../docs/plans/STARTER-BASELINE.md).

## Procedure
1. Identify unresolved consequential questions and dependencies; reuse existing research/questionnaires rather than create duplicates.
2. Keep a compact map in the relevant plan: destination, resolved decision links, open questions, dependencies, exclusions and next frontier. No second status store.
3. Resolve one ready question via interview/grilling (preference), research (evidence), authorized prototype (feasibility) or questionnaire (stakeholder).
4. If a distinct decision ticket is necessary, record question, why it blocks, options, recommendation, required input, resolution method, status, dependencies, outcome, consequences and links in the relevant existing planning artifact. Do not create a new tracker tree implicitly.
5. Ask for approval; record consequential decisions as ADRs, reversible conventions in the right instructions; update links/statuses. Defer non-blocking unknowns explicitly.

## Skills/methods to use
Wayfinder-style mapping, grilling/grill-with-docs, domain-modeling, codebase-design, research; prototype only when separately authorized. Native tracker behavior may need a small adaptation.

## Expected output
Decision-oriented map, resolved choices and linked research/questionnaires/ADRs; clear ready frontier or explicit blocker.

## Done when
All blocking choices resolved or work remains explicitly blocked; deferred items do not gate unrelated work; enough clarity for future spec.

## Escalation rule
Stop and ask the user whenever a new or changed product, architecture or contract decision is needed. Resume only within explicitly approved scope; record the choice in the appropriate artifact.
