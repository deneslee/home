---
id: RES-2026-11-26-monorepo-patterns
title: Monorepo patterns
status: Concluded
date: '2026-11-26'
---

# Monorepo patterns


## Question / decision informed
How much physical package separation is useful for a reusable Convex-based foundation? Q1–Q5, Q19–Q28; [ADR-0001](../adr/0001-hybrid-monorepo.md), [0003](../adr/0003-independent-ui-package.md), [0004](../adr/0004-cohesive-convex-package.md).

## Findings
Previous GitHub inspection prioritized 3k+ stars for general architectures and 500+ for Convex. Approximate historical counts, not freshly verified:

| Repository | Stars then | Pattern |
|---|---:|---|
| [Twenty](https://github.com/twentyhq/twenty/tree/main/packages) | 61.5k | Cohesive front/server packages, internal modules |
| [Directus](https://github.com/directus/directus/tree/main/packages) | 38.7k | Distributed providers/extension SDK at scale |
| [Medusa](https://github.com/medusajs/medusa/tree/main/packages) | 37.4k | Modular provider ecosystem |
| [Backstage](https://github.com/backstage/backstage/tree/main/packages) | 34.9k | Mature plugin platform, not initial template |
| [create-t3-turbo](https://github.com/t3-oss/create-t3-turbo/tree/main/packages) | 6.1k | Cohesive workspace packages |
| [Convex Better Auth](https://github.com/convex/better-auth) | 766 | Multiple targets in one library |
| [Markdown site](https://github.com/waynesutton/markdown-site) | 627 | One Convex project with internal modules |
| [React starter kit](https://github.com/michaelshimeles/react-starter-kit) | 609 | Centralized Convex integration |

[Convex best practices](https://docs.convex.dev/understanding/best-practices/) favor native functions/helpers; [Components](https://docs.convex.dev/components/authoring) provide stronger isolation/distribution. [Turborepo workspace guidance](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository) supports cohesive app/library boundaries, independently of choosing its runner.

## Options and recommendation
Flat workspace + internal modules: fewer packages and simpler locality; extract when independent reuse, installation, deployment or dependency isolation earns the cost. Provider-per-package makes independent distribution easier but adds overhead. Chosen flat cohesive approach; group later, one Convex package. See accepted ADRs above.

## Limitations
Popularity is a filter, not evidence of architectural suitability. No combined exact-stack repo met the previous 500-star threshold; no build or benchmark performed. Source commits to be pinned during relevant research.
