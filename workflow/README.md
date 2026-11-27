# Workflow routing

Choose the workflow for the actual problem; not a mandatory linear pipeline. Current scope is starter only. Product and implementation workflows are reusable instructions, not authorization.

| Situation | Workflow |
|---|---|
| Reusable base missing/unverified | [Establish starter baseline](establish-starter-baseline.md) |
| Future product intent unclear | [Shape product intent](shape-product-intent.md) |
| Interdependent unknowns | [Map and resolve decisions](map-and-resolve-decisions.md) |
| Evidence needed | [Research open question](research-open-question.md) |
| Human answer needed | [Create questionnaire](create-questionnaire.md) |
| Future slice needs alignment | [Specify vertical slice](specify-vertical-slice.md) |
| Authorized ready slice | [Implement vertical slice](implement-vertical-slice.md) |
| Output ready for review | [Review and retro](review-and-retro.md) |

## Skill integration

Use [Matt Pocock skills](https://github.com/mattpocock/skills) on demand: [grilling](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md), [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md), [codebase-design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md), [wayfinder](https://github.com/mattpocock/skills/blob/main/skills/engineering/wayfinder/SKILL.md), [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md). Add [Convex skills](https://docs.convex.dev/ai/agent-skills), [TanStack Intent](https://tanstack.com/intent/latest/docs/overview) or other framework guidance for relevant sessions only. Skill availability and names may change; verify before invoking. Installed ≠ loaded; document routing is not a permission barrier.

## Onboarding / tracker conventions

During authorized onboarding, run [setup-matt-pocock-skills](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md) with the actual starter conventions. Present any required config/path changes before writing. Current structure: one baseline plan (decision map), dated research records, grouped human questionnaires, native `docs/adr/` and index. No tracker configuration directory, separate tickets directory, product glossary or spec now. Resolve a record by relative path or ID; read only its relevant links; update status/outcome at source and synchronize indices/plan references. Research is the work item, not duplicated in a task. Claim/coordination for concurrent agents requires explicit coordination, not presumed atomic Markdown locks. For later execution, choose a tracker and publication paths explicitly; do not assume native `.scratch/` instructions are overridden. Smoke-test research publication, ADR creation, decision mapping, ticket retrieval and scoped context before minimally adapting a conflicting skill. Keep upstream skills where possible; no fork upfront.

**Escalation:** all workflows stop for unresolved product, architecture or contract choices. See [AGENTS.md](../AGENTS.md). Only approved consequential choices become accepted ADRs. Current work: [baseline plan](../docs/plans/STARTER-BASELINE.md).
