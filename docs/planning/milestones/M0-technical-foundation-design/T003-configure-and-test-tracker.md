---
id: T003
title: Configure and test documentation tracker
milestone: M0
type: task
execution: HITL
status: planned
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
- [ ] In a fresh Codex session, invoke `setup-matt-pocock-skills`; choose custom/other Markdown tracker, existing AGENTS.md, native single-context ADR layout. Confirm drafts before edits; do not select .scratch or initialize app/repo remote.
- [ ] Verify `research` reads/writes a scoped R-file, `grill-with-docs` uses native ADR location, `wayfinder` loads milestone/map and computes frontier, `to-spec` and `to-tickets` target correct locations (disposable examples only; remove scratch outputs).
- [ ] Run `python .agents/skills/planning/scripts/plan.py --check` and `--ready`; test claim/resolution, generated indexes and direct ID/path retrieval. Test that a proposed ADR blocks approval-dependent work. Verify no duplicate records.
- [ ] If path conflict occurs, record exact skill/version and failure; propose smallest local adaptation, not wholesale fork. No real implementation tickets yet.

## Human review
- [ ] Approve resulting setup and any necessary adaptation; retain native plugin if it works.

## Acceptance criteria
- [ ] Real installed-client compatibility demonstrated or explicit workaround agreed.
- [ ] No changes to application code or unnecessary generated documentation. Planning tooling may be tested with disposable fixtures.
- [ ] M0 exit approved; M1 research may proceed.

## Verification
Record tested tool/skill version, observed paths and pass/fail for each operation in Result. Do not equate this file's existence with successful setup.
