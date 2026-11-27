---
id: RES-2026-11-26-extension-feasibility
title: Extension feasibility
status: Open
date: '2026-11-26'
---

# Extension feasibility


## Question / decision informed
[Deferred ADR-0006](../adr/0006-progressive-extensibility.md); [ADR-0007](../adr/0007-extension-trust-boundaries.md) records accepted trust policy. Q8, Q11–Q13, Q16–Q18, Q23, Q36–Q41 accepted as architectural direction; not a detailed protocol specification.

## Findings
- [Convex Components](https://docs.convex.dev/components/authoring) and [runtimes](https://docs.convex.dev/functions/runtimes): native modules/components precede distributed backend packages; code changes may require deployment. Runtime activation of deployed code differs from independent installation/loading.
- [Vite features](https://vite.dev/guide/features.html), [Start execution model](https://tanstack.com/start/latest/docs/framework/react/guide/execution-model): build-time dependency and route/runtime boundaries constrain arbitrary independent loading. Exact feasibility depends on host and bundling choices.
- [Semantic Versioning](https://semver.org/) and [Pocock codebase-design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md): package compatibility and behavioral contracts only where actual seams exist; semantic versions alone do not guarantee behavior. Trusted same-process code is not sandboxed.

## Options / recommendation
Native build-time registration first, shared workspace and deployment-wide scope initially; later consider runtime activation, managed installation (may redeploy), then independent loading where feasible. Native metadata/typed registration first, declarative manifest when discovery needs it. Defer custom registry, SDK, compatibility engine, permissions framework, migration and dynamic loader. Installation, activation and replacement are distinct; uninstall must not silently remove persistent data. These are future design principles, not stable executable contracts.

## Follow-up (non-blocking)
Reopen only for a real extension requirement. Compare concrete runtimes, threat model, deployment, compatibility, state ownership/migrations and failure recovery; then seek approval for specific mechanics. Use scoped Convex/Start docs, codebase-design and research. No feasibility experiment, versioned protocol or isolation mechanism approved. Does not block starter baseline.
