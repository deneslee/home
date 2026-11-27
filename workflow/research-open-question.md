# Research an open question

## When to use
A narrowly framed uncertainty needs external evidence or prior art.

## Inputs
Question, decision informed, constraints, success criteria, relevant accepted decisions and any prior evidence.

## Procedure
1. Restate question, constraints, alternatives and the decision it informs; inspect existing dated research before creating a new record.
2. Load only relevant skills/tools; prefer primary docs/llms.txt, upstream source and exact release/commit; use Exa for discovery, GitHub inspection for repo evidence. No clone/install in planning-only work.
3. Record dated findings, claim-level links, comparison, limitations, recommendation and follow-up decision in `docs/research/YYYY-MM-DD-<slug>.md`. Keep it understandable without an ADR. Distinguish observed facts from inference and tests from proposals.
4. Status Open while unresolved; Concluded when answered or narrowed with enough evidence; Archived when no longer active. Link to the relevant ADR or questionnaire/plan question; decision may remain open after research concludes.
5. Route preference/approval to human; never promote recommendation automatically. Before archiving evidence, preserve provenance and update references.

## Skills/methods to use
Pocock research; relevant framework skills/Intent, Exa, GitHub and primary documentation. Verify tool availability, versions, dates; unrelated tools not needed.

## Expected output
One concise self-contained evidence record and actionable recommendation; updated decision routing.

## Done when
Sources cited; trade-offs and limitations visible; question answered or explicitly narrowed; next decision clear; no unapproved choice treated as accepted.

## Escalation rule
Stop and ask the user whenever a new or changed product, architecture or contract decision is needed. Resume only within explicitly approved scope; record the choice in the appropriate artifact.
