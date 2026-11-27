---
id: RES-2026-11-26-documentation-practices
title: Documentation and agent workflow practices
status: Concluded
date: '2026-11-26'
---

# Documentation and agent workflow practices


## Question / decision informed
How to keep a reusable starter lean, with research, decisions, context routing and later product work separated? Informs [documentation rules](../../AGENTS.md) and the [issue tracker mapping](../agents/issue-tracker.md). Latest handoff and approved manifest override earlier milestone-based proposals.

## Findings (prior Exa and upstream skill inspection)
- [Nygard ADRs](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions), [MADR](https://adr.github.io/madr/): concise consequential decision, context, alternatives and consequences; evidence separate.
- [Pocock domain-modeling / ADR format](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/ADR-FORMAT.md): use native `docs/adr/` and create ADRs for genuine hard-to-reverse trade-offs. Glossary only for actual domain language.
- [Wayfinder](https://github.com/mattpocock/skills/blob/main/skills/engineering/wayfinder/SKILL.md): dependency-aware decisions, map as index not store; load only relevant evidence.
- [Research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md): narrow question, primary sources, standalone cited artifact.
- [Microsoft work items](https://microsoft.github.io/code-with-engineering-playbook/documentation/guidance/work-items/), [Shape Up](https://basecamp.com/shapeup/shape-up): scoped outcomes, observable completion, detail only as needed. [Diátaxis](https://diataxis.fr/) separates documentation purposes, not project tracking.
- [AGENTS.md](https://agents.md/), [Codex agent configuration](https://learn.chatgpt.com/docs/agent-configuration/agents-md.md): scoped guidance; verify actual client instruction discovery. [Pocock setup](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md) and [native local tracker](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/issue-tracker-local.md): tracker conventions may target `.scratch/`; some skills require adaptation if custom paths are used.

## Options and recommendation
Previously explored milestone-centric records and a custom tracker. Latest approved choice: artifact-oriented starter, one plan, dated research, questionnaires, native ADRs, reusable workflows. No duplicate tracker/map, product plans, or configuration directory now. User-supplied HANDOFF(1).md (sections 3–5) supplies the workflow templates; latest scope/manifest overrides migration instructions and product-specific examples.

## Limitations
No skill execution/compatibility smoke test or tracker configuration yet. Research conventions are project adaptations, not an upstream prescribed directory hierarchy. Test skill behavior during authorized onboarding before making minimal local adaptations.
