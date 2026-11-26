---
name: planning
description: Create, retrieve, update and validate the project's milestone, task, research, specification and decision records. Read before editing planning files.
---

# Planning system

## Layout
Planning records live in docs/planning/. Skill templates and scripts live alongside this skill. Native ADRs stay in `docs/adr/`; `docs/agents/` contains thin compatibility adapters. No planning files at repository root.

| Record | Path relative to repository root |
| --- | --- |
| Roadmap (generated) | `docs/planning/roadmap.md` |
| Milestone/map | `docs/planning/milestones/M<n>-slug/README.md` |
| Task | Owning milestone `T<nnn>-slug.md` |
| Research | Owning milestone `R<n>-slug.md`, or `docs/planning/research/` when shared |
| Specification | Owning milestone `spec.md`, only after sufficient discovery and approval |
| Significant decision | `docs/adr/NNNN-slug.md` |
| Historical discussions/source snapshots | `docs/planning/archive/` (not loaded by default) |

Use the [templates](templates/) as starting points. Milestones describe verifiable outcomes, phases are workflow stages, and distant milestones remain high level. Write concise self-contained records; expand only when needed. Do not duplicate research as a task or add empty directories.

## Metadata and lifecycle
- Required: `id`, `title`, `status`; `milestone` for owned tasks/research. `blocked_by` lists stable IDs only when needed. Milestone `related` lists shared research and ADRs for navigation; it does not block work. Task `type`: decision, prototype, implementation, task; `execution`: HITL or AFK. Research AFK unless otherwise noted. Preserve existing IDs and allocate new IDs monotonically; never reuse deleted IDs. Do not delete records to close work.
- Work: `planned`, `in_progress`, `review`, `done`; `deferred`/`cancelled` when explicit. ADR: `proposed`, `accepted`, `superseded`, or `rejected`/`deprecated`/`deferred`. Only the human approves significant decisions and milestone closure. Research completion is not approval. Work blockers require `done`; ADR blockers require `accepted`. `blocked` and `ready` are derived. Deferred/cancelled items do not satisfy dependencies. Never silently change blockers.
- Use relative links, one owner per fact. Canonical status is frontmatter; generated indexes are read-only. Optional triage only when installed/configured; human approval required before setting `ready-for-agent`; never infer readiness from a proposal.
- Metadata uses a restricted flat YAML subset (scalars and inline/block lists) supported by the dependency-free validator. Avoid nested objects and multiline values.

## Operations
| Operation | Procedure |
| --- | --- |
| Fetch | Open exact path or search filenames/frontmatter for unique ID; read record and relevant dependencies, no whole-project scan. |
| Publish | Allocate ID, create from template, add explicit blockers or related references as appropriate. |
| Frontier | `python .agents/skills/planning/scripts/plan.py --ready`; active milestone only, planned unclaimed work with satisfied blockers. Read owning milestone and respect authorization. |
| Claim | Re-read latest metadata, set in_progress; coordinate concurrent work with human (file edits are not atomic locks). |
| Resolve | Append findings/result, check acceptance criteria; review if approval required, done only when satisfied. |
| Reopen | Record reason, revise status; preserve decision history/supersession. |
| Synchronize | Run generator, then `--check`. Do not manually edit generated sections. |
| Comments | Append concise dated notes in Result/Findings, not a new document. |

## Workflow
Small fixes may only require task → implement → verify once authorized. Larger uncertain work: discover (grilling/Wayfinder) → research/prototype → human decisions → approved spec → independently verifiable vertical tickets → implementation/TDD → review → update durable docs. Use relevant upstream skills, not new copies. No implementation under a decision/research authorization.

Wayfinder map is the milestone README: Goal = Destination; Requirements = Notes; accepted decisions and completed work = decisions-so-far; Not yet specified = fog; Out of scope = exclusions. Use R-file as research, decision T = grilling, prototype T = prototype, supporting T = task. One decision session at a time; independent research may be parallel if authorized. No second map or tracker. Add newly sharp work only. `to-spec`, `to-tickets` and `implement` require appropriate authorization.

## Tooling
Run from repository root (Python 3.10+; no third-party packages):

```sh
python .agents/skills/planning/scripts/plan.py
python .agents/skills/planning/scripts/plan.py --check
python .agents/skills/planning/scripts/plan.py --ready
python .agents/skills/planning/scripts/plan.py --next T
```

Generator validates ID uniqueness (including equivalent numeric IDs), metadata, status, dependencies, cycles, relative link targets and stale generated indexes. It does not enforce human approval, atomic claims or historical ID reuse after deletion; these are workflow rules. Do not install anything solely to run it without authorization. Actual installed-client compatibility remains open in [T003](../../../docs/planning/milestones/M0-technical-foundation-design/T003-configure-and-test-tracker.md).

## Compatibility
Upstream [native local tracker](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/issue-tracker-local.md) uses `.scratch` and textual metadata. [to-tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md) and [wayfinder](https://github.com/mattpocock/skills/blob/main/skills/engineering/wayfinder/SKILL.md) may assume native paths. Configure custom/other, not native local. If an installed skill ignores this adapter, stop, record version/failure and propose the smallest local adaptation; no silent duplicate records.
