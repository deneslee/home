---
id: RES-2026-11-26-starter-and-toolchain
title: Starter and toolchain
status: Open
date: '2026-11-26'
---

# Starter and toolchain


## Question / decision informed
Which starter, workspace manager, dependency versions and task runner are compatible? [Q50–Q53](../questionnaires/technical-stack-review.md#q50) and [Q63](../questionnaires/engineering-workflow-review.md#q63).

## Findings from prior session
| Candidate | Use / gap |
|---|---|
| [Official Mantine Start starter](https://github.com/mantinedev/mantine-tanstack-start-template) | Prior inspection: Mantine, Start, Vite+/Oxc; needs Convex and Yarn-to-pnpm migration if pnpm selected |
| [Plutus](https://github.com/mashafrancis/plutus) | Vite+/pnpm/Convex pattern; different UI stack |
| [Convex Meetings](https://github.com/saranatour1/convex-meetings) | Start/Convex/Vite+ and hosted integration lead |
| [Solomou template](https://github.com/richardsolomou/template-tanstack-start-convex) | Convex/Query/SSR reference; different UI/tooling |
| [Trellaux](https://github.com/TanStack/router/tree/main/examples/react/start-convex-trellaux) | Official Convex/Start example |
| [Kickstart](https://github.com/Balastrong/kickstart), [create-convex-monorepo](https://github.com/adamtrip-solutions/create-convex-monorepo) | Original conversation leads; not independently validated |

[Workspaces](https://pnpm.io/workspaces), [catalogs](https://pnpm.io/catalogs), [Vite+ tasks](https://viteplus.dev/guide/run) provide candidate workspace/dependency/task orchestration. Vite+ task ordering and caching may avoid needing Turbo or Nx. Original Ask AI material had no Vite+/Nx comparison.

## Options / recommendation (not approved)
Official Mantine starter plus selective references; pnpm single lockfile, Vite+ first; latest compatible releases, not blind latest; verify Node, peer ranges, prereleases. Alternatives: Convex-first/Start starter, native Vite/Oxc, Yarn/Bun, Turbo/Nx when justified. Do not merge repositories.

## Follow-up and limitations
Pin source commits and compare real manifests; produce version/runtime matrix, migration effort, persistent dev process/codegen/cache behavior, reproducible command plan. No version/build verified. Start with GitHub inspection, official docs, Pocock research and relevant tooling skills; no cloning/installing in research-only work. Prior user-supplied DeepSeek and Convex Ask AI transcripts are secondary leads, not proof.
