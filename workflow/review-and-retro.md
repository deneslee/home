# Review and retro

## When to use
After a research deliverable, authorized implementation or baseline completion; before declaring work done.

## Inputs
Actual outputs, accepted scope/contracts/ADRs, acceptance criteria, test/check results and any deviations.

## Procedure
1. Compare output to scope, accepted decisions and criteria; verify links, status and evidence. For code, review boundary enforcement, server-side authorization where applicable, errors/loading/empty states, and meaningful behavior tests.
2. Identify defects, missing decisions, scope creep and unverified claims; fix authorized defects or record explicit follow-ups, no silent new decisions.
3. Ask what was learned, which rule should persist, what context was missing and what could be automated on evidence.
4. Update durable docs and instructions only for approved changes; synchronize ADR index and references. Move temporary planning out only after approval and preserve evidence links/provenance.
5. Report checks performed, failures, limitations and remaining blockers.

## Skills/methods to use
Code-review where available, relevant verification tools, codebase-design; review docs with the human as needed.

## Expected output
Review findings, verified checks, approved durable lessons and narrowly scoped follow-ups.

## Done when
Findings resolved or explicitly routed; docs and actual work agree; no implicit decision or unsupported completion claim.

## Escalation rule
Stop and ask the user whenever a new or changed product, architecture or contract decision is needed. Resume only within explicitly approved scope; record the choice in the appropriate artifact.
