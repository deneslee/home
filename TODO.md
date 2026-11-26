## **2. Planning conventions**

| Concern                | Final recommendation                         |
| ---------------------- | -------------------------------------------- |
| Format                 | Markdown + minimal YAML                      |
| Hierarchy              | Roadmap → Milestone → Tasks                  |
| Milestone              | Verifiable outcome                           |
| Phase                  | Workflow stage, not another record type      |
| Specification          | Optional milestone-level `spec.md`           |
| Research               | Standalone R-files                           |
| Decisions              | Native `docs/adr/`                           |
| IDs                    | Stable; preserve existing IDs                |
| Dependencies           | `blocked_by`; derive readiness               |
| Status                 | One canonical owner                          |
| Indexes                | Automatically generated                      |
| Historical discussions | Archive                                      |
| Future work            | Progressive elaboration                      |
| Skills                 | Upstream Pocock + thin custom planning skill |

Keep the existing `home-repo` dependency semantics, but adapt Mantine's `plan-index.mjs` for validation, generated indexes and ready-task discovery.

## **3. Development workflow**

**Discover**

Grilling / Wayfinder

**Investigate**

Research / Prototypes

**Decide**

Human approval / Significant ADRs

**Specify**

Approved requirements and design

**Slice**

Small, verifiable implementation tickets

**Implement and verify**

TDD / Review / Tests

**Consolidate**

Update durable docs / Archive completed planning

Use the full workflow for large, uncertain efforts. Skip unnecessary stages for straightforward changes.

This combines Pocock's decision-oriented discovery, HumanLayer's research-plan-implement methodology and OpenSpec's separation of active changes from durable specifications.

GitHub+2

## **4. Local and cloud coding strategy**

| Approach                                 | Recommendation                          |
| ---------------------------------------- | --------------------------------------- |
| Everything in one repository             | Adopt now                               |
| Separate planning repository             | Consider later                          |
| Scripts moving documents back and forth  | Avoid                                   |
| Script generating read-only task context | Consider later                          |
| Git sparse checkout                      | Optional                                |
| GitHub Issues as tracker                 | Viable future alternative               |
| Codex Cloud setup scripts                | Use when onboarding coding              |
| Shared skills repository                 | Consider when multiple projects need it |

Keeping documentation in the repository **does not mean loading it into the AI context**.

Agents should initially read only `AGENTS.md`, the selected task, relevant specification sections and applicable architecture constraints.

If you eventually separate repositories, use authenticated retrieval or a version-pinned context export rather than bidirectional file synchronization. Codex Cloud supports reusable environments, repositories and setup scripts.

ChatGPT Learn+1

## **5. References**

The following are worth studying before finalizing the system.

| Resource                                                                                                                                           | Practice worth adopting                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| [AI Hero](https://www.aihero.dev/?utm_source=chatgpt.com)                                                                                          | Overall engineering workflow                 |
| [Matt Pocock Skills](https://github.com/mattpocock/skills?utm_source=chatgpt.com)                                                                  | Discovery, specifications, tickets, TDD      |
| [Home Repo Pattern](https://www.aihero.dev/the-home-repo-pattern?utm_source=chatgpt.com)                                                           | Shared knowledge across repositories         |
| [HumanLayer — Advanced Context Engineering](https://www.hlyr.dev/blog/advanced-context-engineering?utm_source=chatgpt.com)                         | Research-plan-implement                      |
| [HumanLayer — Skills and Workflows](https://docs.humanlayer.com/reference/skills-workflows?utm_source=chatgpt.com)                                 | Structured agent workflows                   |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec?utm_source=chatgpt.com)                                                                          | Active changes versus durable specifications |
| [GitHub Spec Kit](https://github.com/github/spec-kit?utm_source=chatgpt.com)                                                                       | Specification-driven development             |
| [Spec Kit — Specification Persistence](https://github.com/github/spec-kit/blob/main/docs/concepts/spec-persistence.md?utm_source=chatgpt.com)      | Specification lifecycle                      |
| [Get Shit Done (GSD)](https://github.com/gsd-build/get-shit-done?utm_source=chatgpt.com)                                                           | Milestones, phases, context management       |
| [Martin Fowler — Exploring SDD](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html?utm_source=chatgpt.com)                    | Critical comparison of planning frameworks   |
| [OpenAI — ExecPlans](https://developers.openai.com/cookbook/articles/codex_exec_plans?utm_source=chatgpt.com)                                      | Self-contained execution plans               |
| [OpenAI — Codex Cloud Environments](https://learn.chatgpt.com/docs/environments/cloud-environments?utm_source=chatgpt.com)                         | Cloud execution                              |
| [Anthropic — Effective Context Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents?utm_source=chatgpt.com) | Context efficiency                           |
| [Anthropic — Long-running Agent Harnesses](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents?utm_source=chatgpt.com)  | Session continuity and verification          |
| [Matklad — ARCHITECTURE.md](https://matklad.github.io/2021/02/06/ARCHITECTURE.md.html?utm_source=chatgpt.com)                                      | Concise architectural maps                   |
| [Agent Skills Standard](https://agentskills.io/?utm_source=chatgpt.com)                                                                            | Progressive disclosure                       |
| [MADR](https://adr.github.io/madr/?utm_source=chatgpt.com)                                                                                         | Architectural decisions                      |
| [Shape Up](https://basecamp.com/shapeup?utm_source=chatgpt.com)                                                                                    | Scope and progressive planning               |
| [Diátaxis](https://diataxis.fr/?utm_source=chatgpt.com)                                                                                            | Documentation organization                   |
