# Issue tracker: repo Markdown records

Work is tracked in the repo's existing Markdown records, not GitHub Issues or `.scratch/`. Each record type has one home and one status field. That status is the source of truth; the plan's routing table and the ADR index mirror it and change in the same edit as the record.

| Record | Home | Identity | Status field |
|---|---|---|---|
| Decision map / plan | `docs/plans/<PLAN>.md` | frontmatter `id` | frontmatter `status` |
| Research | `docs/research/YYYY-MM-DD-<slug>.md` | frontmatter `id` | frontmatter `status`: Open / Concluded / Archived |
| Human decision | `## Qnn` section in a grouped `docs/questionnaires/Qaa-Qbb_<topic>.md` | `Qnn` (numbering continues from the highest existing) | heading suffix: Unanswered / Answered / Deferred, plus `Answer:` line |
| Consequential choice | `docs/adr/NNNN-<slug>.md` | `ADR-NNNN` | frontmatter `status`: Proposed / Accepted / Deferred / Superseded; mirror in `docs/adr/README.md` index |

Triage labels are unused. Specs and implementation tickets are not authorized yet: when a skill would publish one, stop and ask.

## When a skill says "publish to the issue tracker"

Publish by record type:

- **Research** → new research record; link it from the plan's routing table.
- **Question for the user** → new `Qnn` section in the questionnaire for its topic, with context, recommendation, alternatives, evidence link and `Answer: pending.`
- **Questionnaire for someone else** (`/to-questionnaire`) → `docs/questionnaires/<slug>.md`.
- **Consequential choice** → ADR with status Proposed, only on user request; Accepted only after explicit approval.
- **Spec / ticket** → stop and ask.

## When a skill says "fetch the relevant ticket"

`Qnn` → its section in `docs/questionnaires/`. `RES-…` / `ADR-…` / plan id → that file. Read only the referenced record and what it links to.

## Wayfinding operations

Used by `/wayfinder`. The map is the plan; tickets are questions and research records.

- **Map**: the plan file. Destination = Objective; Out of scope = Explicitly excluded scope; Not yet specified = deferred rows; Decisions so far = links to Accepted ADRs and Answered questions. The map holds links, gists and mirrored statuses; answers live only in their record.
- **Ticket type**: research → research record; grilling → `Qnn` section; task → plan checklist row; prototype → requires separate authorization, stop and ask.
- **Blocking**: the plan's "Blocked by" / "Needed before" columns. Unblocked when every blocker is Concluded, Answered or Accepted.
- **Frontier**: open, unblocked items in plan order.
- **Claim**: no atomic claim exists. State the claimed item to the user before work; parallel sessions need explicit coordination from the user.
- **Resolve**: research → findings in the record, status Concluded. Grilling → user's answer in the `Answer:` line, status Answered; route a consequential answer to a Proposed ADR for approval. Then update the plan's mirrored status and add a link to Decisions so far.
- **Research output**: the research record in `docs/research/`, committed on the working branch. Throwaway research branches are unused.

## Pull requests

PRs as a request surface: off.
