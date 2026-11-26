---
id: R03
title: TanStack Start, Router, Zustand and SSR
status: planned
questions:
- Q45
- Q46
- Q49
milestone: M1
blocked_by:
- R01
---

# TanStack Start, Router, Zustand and SSR

## Questions
Review loader hydration, SSR request scope, auth and store cleanup, URL vs global state. Explicitly test whether Zustand adds value.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: TanStack Start/Router/Query Intent; Zustand docs; GitHub; Exa..
- Prerequisites: [R01](R01-starter-compatibility.md)
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q45, Q46, Q49. Do not need the archive to understand this brief.

## Prior findings and candidate direction
Prior proposal: selective SSR using Start, Router owns URL/navigation; React local state; Query async data; optional DB local projections; Zustand cross-component client state (user preference, not assistant's initial recommendation). No copying Convex data into Zustand. Verify request-local store/client/cache identity and hydration, auth context before protected loaders, subscription continuation on browser, logout cleanup and import protection. [Start execution model](https://tanstack.com/start/latest/docs/framework/react/guide/execution-model), [selective SSR](https://tanstack.com/start/latest/docs/framework/react/guide/selective-ssr), [Convex Start](https://docs.convex.dev/client/tanstack/tanstack-start), [Zustand](https://zustand.docs.pmnd.rs/). No tested SSR configuration. Compare React/context only vs Zustand; route-specific SSR vs SPA/all-SSR.

## Evidence required / completion
Runtime/data-flow map; Zustand usage rules and SSR risk checklist.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [TanStack docs index](https://tanstack.com/llms.txt)
- [Convex + Start](https://docs.convex.dev/client/tanstack/tanstack-start)
- [Start execution model](https://tanstack.com/start/latest/docs/framework/react/guide/execution-model)
- [Zustand docs](https://zustand.docs.pmnd.rs/)
- [Start selective SSR](https://tanstack.com/start/latest/docs/framework/react/guide/selective-ssr)
- [Start import protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection)

Prior findings preserved from the earlier session; not newly verified. Current research not started. No final recommendation approved.
