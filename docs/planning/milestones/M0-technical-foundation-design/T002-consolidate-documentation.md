---
id: T002
title: Consolidate documentation
milestone: M0
type: task
execution: AFK
status: done
blocked_by:
- T001
---

# Consolidate documentation

## Objective
Replace the previous two dependent documentation structures with one approved canonical milestone hierarchy.

## Acceptance criteria
- [x] Roadmap and AGENTS are the only root files.
- [x] Native ADR path; question IDs and status provenance retained.
- [x] Research briefs contain substantive prior findings and direct evidence links; no ADR prerequisite.
- [x] Relative links, YAML, IDs and dependency edges checked.
- [x] No code, HTML or speculative implementation tasks.

## Result
Canonical migration complete; prior archive retained independently. All 68 historical question statuses retained; Q6 and Q66 clarified by later HTML deferral. 13 existing ADR IDs retained, 8 accepted (hosting constraint only for 0012), 5 proposed. Research R01–R11 retained; R012–R013 preserve earlier findings. Actual plugin compatibility not tested; see [tracker onboarding](T003-configure-and-test-tracker.md).

Historical result: the original root-level layout was subsequently superseded by the consolidated `docs/planning/` layout; this task records the earlier migration.
