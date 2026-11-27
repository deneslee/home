# Create questionnaire

## When to use
A decision needs human or stakeholder input rather than more external research.

## Inputs
Decision questions, context, constraints, options, relevant evidence and expected decision impact.

## Procedure
1. Group related questions; remove questions already answered and ask only blocking or meaningful unknowns.
2. For each, provide concise context, options, trade-offs, recommendation (if supported), status and evidence link. Preserve existing preference separately from final answer.
3. Ask the appropriate person; allow revise/defer. Record response verbatim enough to preserve intent in the same questionnaire.
4. After explicit approval, route consequential choices to ADR; ordinary conventions to instructions; update plan and open research. Mark Answered only when resolved, Archived after no longer needed.

## Skills/methods to use
Grilling, to-questionnaire if available (verify actual skill name), decision mapping; research for evidence, not preference.

## Expected output
Open/Answered/Archived questionnaire under `docs/questionnaires/`, recorded answers and decision impact.

## Done when
Human answers or explicitly defers; unresolved items remain open; decisions recorded in canonical destinations.

## Escalation rule
Stop and ask the user whenever a new or changed product, architecture or contract decision is needed. Resume only within explicitly approved scope; record the choice in the appropriate artifact.
