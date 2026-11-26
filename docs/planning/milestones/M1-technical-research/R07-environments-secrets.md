---
id: R07
title: Environments and secrets
status: planned
questions:
- Q49
- Q57
- Q58
milestone: M1
blocked_by:
- R04
- R06
---

# Environments and secrets

## Questions
Map development/production config, auth secrets, public env, request identity, preview quota; ensure fail-closed authorization.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: Convex/Start docs/skills; hosting docs; research skill..
- Prerequisites: [R04](R04-authentication.md), [R06](R06-zero-cost-hosting.md)
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q49, Q57, Q58. Do not need the archive to understand this brief.

## Prior findings and candidate direction
Prior preference: distinct dev/prod deployments, previews on demand, validate per-runtime configuration, no shared production credentials/data. Browser public env vs Start server secrets vs Convex backend credentials; extension settings belong to owning module, provider selection to app composition. Native runtime config before centralized service. Verify free-tier deployment counts, exact auth/host setup and leak prevention. [Convex local deployments](https://docs.convex.dev/cli/local-deployments) development only; review current preview and production rules. [Start import protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection) and backend authorization matter independently of route protection.

## Evidence required / completion
Environment matrix and secret boundaries; no actual secrets or provisioning.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [Start execution model](https://tanstack.com/start/latest/docs/framework/react/guide/execution-model)
- [Convex runtimes](https://docs.convex.dev/functions/runtimes)
- [Convex local deployments](https://docs.convex.dev/cli/local-deployments)
- [Start import protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection)

Prior findings preserved from the earlier session; not newly verified. Current research not started. No final recommendation approved.
