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

## Planning-agent onboarding (now)

Use existing relevant skills for authorized planning: research, grilling/grill-with-docs, codebase-design, questionnaires and ADRs. Q64 remains unanswered for the broader engineering setup; it does not block current research or a separately approved narrow planning configuration.

1. Inspect installed skill versions, locations, duplication and agent instruction loading read-only. Verify client-specific behavior; do not assume imports or discovery work.
2. Use [setup-matt-pocock-skills](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md) with the conventions below. Present proposed configuration changes before writing; approve setup separately. Do not initialize a repository, install dependencies, add settings or alter installed skills without authorization.
3. Smoke-test research routing, ADR placement, grilling/questionnaires and decision mapping with read-only or disposable examples. Fix only demonstrated incompatibilities, with approval. Do not delay research if the relevant existing skills already work.

## Pocock tracker conventions

| Operation | Existing artifact / rule |
|---|---|
| Decision map / frontier | [STARTER-BASELINE.md](../docs/plans/STARTER-BASELINE.md); identify unresolved dependencies and next ready question |
| Research | `docs/research/YYYY-MM-DD-<topic>.md`; one self-contained record per investigation, no duplicate task |
| Human decisions | Grouped questionnaires in `docs/questionnaires/`; retain question IDs and status |
| Consequential choices | Native `docs/adr/` and its index; no accepted ADR without approval |
| Decision ticket | Add to relevant existing plan/questionnaire only if necessary; no new tracker tree |
| Status and resolution | Update the canonical record and affected summaries; read only relevant linked material |

Use [Wayfinder](map-and-resolve-decisions.md) methodology now, adapted to the existing plan. Its native tracker, branch, issue and publishing operations are not authorized. Do not assume its default paths or those of `to-spec`, `to-tickets` or other skills are overridden. If setup expects `docs/agents/`, `.scratch/`, triage labels or a separate map, stop and present the conflict; do not recreate those files or silently fork skills. No product glossary or spec now. Concurrent claims require explicit coordination, not presumed atomic Markdown locks.

## Coding-agent onboarding (later)

After baseline approval and implementation authorization, when actual packages and commands exist: finalize Q64 and relevant engineering choices; select any needed execution tracker; verify local commands and nested instruction discovery; enable implementation/TDD/testing skills as relevant. Defer native spec/ticket publication until authorized. Smoke-test scoped context and ticket retrieval if used. Keep upstream skills where possible; adapt only proven conflicts.

**Escalation:** all workflows stop for unresolved product, architecture or contract choices. See [AGENTS.md](../AGENTS.md). Only approved consequential choices become accepted ADRs. Current work: [baseline plan](../docs/plans/STARTER-BASELINE.md).
