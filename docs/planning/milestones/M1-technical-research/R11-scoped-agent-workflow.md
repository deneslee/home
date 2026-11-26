---
id: R11
title: Agent skills and scoped documentation
status: planned
questions:
- Q64
- Q65
- Q66
- Q67
milestone: M1
blocked_by:
- R02
- R03
- R05
- R09
---

# Agent skills and scoped documentation

## Questions
Verify relevant skill names and client instruction discovery/precedence; design minimal root and nested guidance; test context sufficiency later.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: Pocock setup/research/codebase-design; AGENTS.md docs; GitHub..
- Prerequisites: [R02](R02-convex-integration.md), [R03](R03-tanstack-zustand.md), [R05](R05-pnpm-viteplus.md), [R09](R09-architecture-enforcement.md)
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q64, Q65, Q66, Q67. Do not need the archive to understand this brief.

## Prior findings and candidate direction
Confirmed documentation workflow: one milestone hierarchy, native ADR paths, minimal YAML, actionable research records, custom tracker, HTML deferred. Other engineering choices Q64–Q68 remain unanswered. [Pocock setup](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md), [Convex skills](https://docs.convex.dev/ai/agent-skills), [TanStack Intent](https://tanstack.com/intent/latest/docs/overview), [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md.md), [skill discovery](https://learn.chatgpt.com/docs/build-skills.md) support scoped guidance. Skills metadata is discovered; full instructions on demand. This is not permission isolation. Codex loads root-to-CWD instructions; start from package or explicitly read relevant nested guidance.

Future scoped instructions (M3 only): root global invariants and tracker; web host composition, SSR/routing; UI reusable presentation only, no backend internals/business rules/provider selection; Convex authorization/validation/transactions/public refs, no UI; core (if justified) pure minimal mechanisms, no concrete providers. Each: owns/excludes, public interface, allowed imports, invariants, verification commands, relevant docs, escalation. Test fresh scoped agent with relevant local guidance and public contracts; whole-app checks still required. Cross-package changes need adjacent interfaces. No nested app instructions until actual layout approved. Q66 HTML proposal superseded by documentation decision (derived later). Lightweight Git workflow Q67 still proposed.

## Evidence required / completion
Scoped instruction plan and context routing; no real AGENTS.md until approved repo structure.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [Pocock grilling](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md)
- [Pocock domain-modeling](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md)
- [Pocock codebase-design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md)
- [Pocock wayfinder](https://github.com/mattpocock/skills/blob/main/skills/engineering/wayfinder/SKILL.md)
- [Karpathy Guidelines (community adaptation)](https://github.com/multica-ai/andrej-karpathy-skills)
- [Convex agent skills](https://docs.convex.dev/ai/agent-skills)
- [TanStack Intent](https://tanstack.com/intent/latest/docs/overview)
- [AGENTS.md convention](https://agents.md/)
- [Pocock skills repository](https://github.com/mattpocock/skills)

Prior findings preserved from the earlier session; not newly verified. Current research not started. No final recommendation approved.
