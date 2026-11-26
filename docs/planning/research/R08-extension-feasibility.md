---
id: R08
title: Extension runtime feasibility
status: deferred
questions:
- Q13
- Q16
- Q36
- Q37
- Q38
- Q39
- Q40
- Q41
---

# Extension runtime feasibility

## Questions
Distinguish build-time, activation, managed deployment, dynamic loading; routing, isolation, migration, compatibility. Only revisit on concrete need.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design. Revisit only when concrete extension demand exists.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: Pocock codebase-design; Convex Components; TanStack/Vite docs; Exa/GitHub..
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q13, Q16, Q36, Q37, Q38, Q39, Q40, Q41. Do not need the archive to understand this brief.

## Prior findings and candidate direction
Accepted design intent: build-time registration → activation of deployed extensions → managed installation (may rebuild/redeploy) → independent dynamic loading only if supported. Logical extension may span execution targets/packages; explicit browser/Start/Convex/external/pure entry points; native metadata first, declarative manifest when independent discovery needed. Capability-owned contracts, explicit replacement; installation != activation != default selection. Deployment-wide activation initially, contextual later; trusted code is not sandboxed. Uninstall must not silently erase data. Native [Vite bundling](https://vite.dev/guide/features.html), [Convex Components](https://docs.convex.dev/components/authoring), [Convex runtimes](https://docs.convex.dev/functions/runtimes), [SemVer](https://semver.org/) constrain evolution. Typed routes/build output and Convex function/schema deployment preclude assuming arbitrary code installation is instantly supported. Compare runtime loaders, deployment automation and isolated external services when real demand arises. Deferred; no extension engine now.

## Evidence required / completion
Feasibility note; triggers for future decisions, not an engine spec.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [Convex Components](https://docs.convex.dev/components/authoring)
- [Convex runtimes](https://docs.convex.dev/functions/runtimes)
- [Vite features](https://vite.dev/guide/features.html)
- [Semantic Versioning](https://semver.org/)
- [Pocock codebase-design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md)

Prior findings preserved from the earlier session; not newly verified. Current research deferred.
