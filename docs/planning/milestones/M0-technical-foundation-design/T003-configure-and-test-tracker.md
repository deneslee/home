---
id: T003
title: Configure and test documentation tracker
milestone: M0
type: task
execution: HITL
status: review
blocked_by:
- T002
---

# Configure and test the documentation tracker

## Objective
Confirm the installed Pocock skills respect the custom Markdown tracker without changing upstream skills unnecessarily.

## Context
- [Tracker configuration](../../../../.agents/skills/planning/SKILL.md)
- [Domain configuration](../../../agents/domain.md)
- [Documentation research](R013-documentation-practices.md)

## To do
- [x] In a fresh Codex session, invoke `setup-matt-pocock-skills`; choose custom/other Markdown tracker, existing AGENTS.md, native single-context ADR layout. Confirm drafts before edits; do not select .scratch or initialize app/repo remote.
- [x] Verify `research` reads/writes a scoped R-file, `grill-with-docs` uses native ADR location, `wayfinder` loads milestone/map and computes frontier, `to-spec` and `to-tickets` target correct locations (disposable examples only; remove scratch outputs).
- [x] Run `python .agents/skills/planning/scripts/plan.py --check` and `--ready`; test claim/resolution, generated indexes and direct ID/path retrieval. Test that a proposed ADR blocks approval-dependent work. Verify no duplicate records.
- [x] If path conflict occurs, record exact skill/version and failure; propose smallest local adaptation, not wholesale fork. No real implementation tickets yet.

## Human review
- [ ] Approve resulting setup and any necessary adaptation; retain native plugin if it works.

## Acceptance criteria
- [x] Explicit local-skill workaround agreed and exercised. See the retest limits below.
- [x] No changes to application code or unnecessary generated documentation. Planning tooling may be tested with disposable fixtures.
- [ ] M0 exit approved; M1 research may proceed.

## Verification
Record tested tool/skill version, observed paths and pass/fail for each operation in Result. Do not equate this file's existence with successful setup.

## Result

2026-11-26. The user approved the setup draft and the five default triage labels. The existing tracker and domain adapters define the custom Markdown tracker and single-context ADR layout. The setup added the Agent skills section to the root AGENTS.md and the [triage mapping](../../../agents/triage-labels.md).

The Pocock skill versions used in the initial smoke test are pinned in skills-lock.json to mattpocock/skills commit `6f7f7831a625f040a8e06a0e7954826b87ce775a`. A fresh Codex CLI 0.172.0 session exercised the installed instructions by file path in a disposable copy. This tests instruction behavior. Automatic skill discovery and slash-command routing were outside the test.

| Operation | Observation | Result |
| --- | --- | --- |
| Setup | The fresh client read the approved AGENTS.md and all three docs/agents adapters. | Passed |
| Research | A fresh research worker read this milestone's R013 and wrote R014-triage-label-smoke-test.md alongside it. The generator indexed the new record and validated all 35 fixture records. | Passed |
| Wayfinder | Read this milestone README as the map. The frontier returned only T003, whose blocker T002 was done. | Passed |
| Grill with docs | Followed grilling and domain-modeling to the ADR index and opened [the data ownership proposal](../../../adr/0008-data-ownership.md). Its status was proposed. | ADR lookup passed |
| To spec | Identified the milestone spec.md destination for the disposable CLI example. Publication requires the ready-for-agent label, which needs separate human approval here. Stopped before publication. | Publication blocked |
| To tickets | Derived one independent ticket to verify a valid record through the tracker CLI. The local publishing step directs output to `.scratch/<feature-slug>/issues/<NN>-<slug>.md` with ready-for-agent status. The configured destination is an owning-milestone T-file. Stopped before publication. | Publication blocked |
| Tracker lifecycle | Retrieved T003 by unique ID and exact path. In a separate fixture, a proposed ADR kept its dependent planned task off the frontier. Accepting the fixture ADR exposed the task. Claiming it removed it, and resolving it with a Result kept it off. The checker detected stale indexes, generation refreshed both affected indexes, and the checker rejected a duplicate T900. | Passed |

### Local publishing retest

2026-11-26. The user selected edits to the repo-local [to-spec](../../../../.agents/skills/to-spec/SKILL.md) and [to-tickets](../../../../.agents/skills/to-tickets/SKILL.md) skills. Both now use the configured tracker for publication and require explicit human approval before assigning `ready-for-agent`. The tracker adapter and AGENTS.md needed no changes for the retest. The Git blob IDs of the tested skill bodies were `56bed9c7f300202bbd539d6d980aa1fe4a654fab` and `152c03b69d7014034629ffb6559bd5bfba687f38`, respectively.

- **Spec publication passed in the fresh CLI.** Codex CLI 0.172.0 loaded the skill by path and wrote the approved disposable `spec.md` in the owning M0 milestone.
- **Ticket publication passed in this session.** The fresh CLI reached ticket ID allocation before hitting its usage limit. A separate disposable run of the local publishing procedure wrote `T004-smoke-find-record.md` and `T005-smoke-follow-blocker.md` in the same milestone. T005 referenced T004 as its blocker. Only T004 appeared in `--ready`. The spec and tickets were verified without a `ready-for-agent` designation or a `.scratch` directory.
- **Validation passed.** The fixture generator refreshed the milestone index and `--check` validated 36 records with zero stale indexes. The retest fixtures were removed. Automatic skill discovery and a complete fresh-CLI ticket run remain unverified. The generic skill validator rejected the existing `disable-model-invocation` key, which was preserved.

T003 awaits human review. M0 closure and the start of M1 research require explicit approval. GitHub Projects was discussed as an option. The configured tracker remains the custom Markdown tracker.
