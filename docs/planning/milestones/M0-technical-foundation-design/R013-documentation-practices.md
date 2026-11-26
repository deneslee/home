---
id: R013
title: Documentation practices and Pocock compatibility
milestone: M0
status: done
---

# Documentation practices and Pocock compatibility

## Questions
How can a Markdown workspace support small context windows, independent research, durable decisions and milestone-scoped work without duplicating records?

## Findings
| Primary guidance | Relevant practice |
|---|---|
| [GitLab planning handbook](https://handbook.gitlab.com/handbook/product/product-processes/planning-with-gitlab/) | Milestones group bounded work; avoid breaking down distant work prematurely. |
| [Microsoft work items](https://microsoft.github.io/code-with-engineering-playbook/documentation/guidance/work-items/) | Narrow scope, acceptance criteria, work understandable by another developer. |
| [Microsoft definition of done](https://github.com/microsoft/code-with-engineering-playbook/blob/main/docs/agile-development/team-agreements/definition-of-done.md) | Explicit verification and completion conditions. |
| [Shape Up](https://basecamp.com/shapeup/shape-up) | Shape outcomes, not an exhaustive task list; preserve flexibility. |
| [Nygard ADRs](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) | Record context, choice, status and consequences; preserve decision motivation. |
| [MADR](https://adr.github.io/madr/) | Structured option evaluation and YAML metadata when useful. |
| [Diátaxis](https://diataxis.fr/) | Different documentation purposes; not a milestone methodology. |
| [Pocock research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md) | Primary sources, claim-level citations, one standalone findings file following repo convention. |
| [Wayfinder](https://github.com/mattpocock/skills/blob/main/skills/engineering/wayfinder/SKILL.md) | Map is an index, not store; frontier, claim, resolve; one decision session at a time (research exception). |
| [ADR format](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/ADR-FORMAT.md) | Native docs/adr/0001-slug.md; 1–3 sentences; create only for costly, nonobvious trade-offs. |
| [Setup skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md) | Configure per-repo tracker, domain doc layout, optional triage; show drafts before writing. |
| [Native local tracker](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/issue-tracker-local.md) | .scratch/<effort>/map.md and issues/NN-slug.md; textual Status, Type, Blocked by. |
| [To tickets](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md) | One ticket per file, dependency edges, independently verifiable vertical slices; native local path hardcoded. |
| [Domain config](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/domain.md) | Relevant ADRs only; glossary lazy; monorepo not necessarily multiple domain contexts. |
| [Codex AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md.md) | Root-to-working-directory discovery; launch locally or explicitly read nested guidance. |
| [Build skills](https://learn.chatgpt.com/docs/build-skills.md) | Progressive disclosure; directory-scoped skills; loading guidance != tool access control. |

## Alternatives and recommendation
Native .scratch tracker minimizes compatibility work; custom milestone tracker avoids duplicate navigation; fork only failing skills after testing. Keep native ADR location. Roadmap = title/status/link index; milestone = outcome and linked records; research = full evidence; ADR = actual decision; task = actionable work. Frontmatter for stable IDs, lifecycle and blocking. HTML only derived later, not canonical. These conventions are a project adaptation, not an external standard.

## Limitations
Prior Exa search requested 20 results across four areas; upstream skill files read via GitHub. Not runtime-tested with the user's Codex plugin. Native to-tickets and Wayfinder conventions may still require minimal local adaptation; do not assume configuration overrides hardcoded paths. No tracker or skill installed by this migration.

## Subsequent planning-system refinement
The later approved layout centralizes planning in `docs/planning/`, keeps native ADRs in `docs/adr/`, and uses deterministic indexing and derived readiness. The earlier recommendation above is retained as provenance. Installed-client compatibility remains untested.
