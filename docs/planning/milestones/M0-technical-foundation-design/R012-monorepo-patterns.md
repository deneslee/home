---
id: R012
title: Monorepo patterns and simplicity
milestone: M0
status: done
questions:
- Q1
- Q2
- Q19
- Q20
- Q25
- Q26
- Q27
- Q29
---

# Monorepo patterns and simplicity

## Questions
How to keep a reusable Convex/TanStack foundation modular without a package per provider or a speculative plugin framework?

## Findings
## High-star architectural references (Round 5)

Prior GitHub search thresholds: 3,000+ general; 500+ Convex; chosen by assistant. No combined Convex/Start exact-stack repository found at 500+ in that search. Popularity not proof of quality; figures approximate snapshot, not freshly verified.

| Repository | Prior stars | Lesson |
|---|---:|---|
| [Twenty packages](https://github.com/twentyhq/twenty/tree/main/packages) | 61.5k | Cohesive front/server packages with internal modules |
| [Directus packages](https://github.com/directus/directus/tree/main/packages) | 38.7k | Distributed storage drivers and extension SDK when justified |
| [Medusa packages](https://github.com/medusajs/medusa/tree/main/packages) | 37.4k | Mature provider/module ecosystem, not initial baseline |
| [Backstage packages](https://github.com/backstage/backstage/tree/main/packages) | 34.9k | Dynamic loading as future reference, not initial package count |
| [create-t3-turbo packages](https://github.com/t3-oss/create-t3-turbo/tree/main/packages) | 6.1k | Simple cohesive workspace conventions |
| [Convex Better Auth](https://github.com/convex/better-auth/tree/main/src) | 766 | Multiple integrations within one library |
| [Markdown Site Convex](https://github.com/waynesutton/markdown-site/tree/main/convex) | 627 | Several capabilities within one Convex project |
| [React starter kit](https://github.com/michaelshimeles/react-starter-kit) | 609 | Centralized Convex integration |

- [Convex best practices](https://docs.convex.dev/understanding/best-practices/): ordinary typed helper modules keep backend behavior close to its data. [Components](https://docs.convex.dev/components/authoring) provide stronger isolation and reusable distribution; they are framework mechanisms, not just folders.
- [Pocock codebase-design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md): depth = behavior behind a small interface; deletion test identifies pass-throughs; test through the interface; justify seams by variation. Interface includes configuration, guarantees, errors and performance, not merely types.
- [Fowler YAGNI](https://martinfowler.com/bliki/Yagni.html), [evolutionary design](https://martinfowler.com/articles/designDead.html), [Metz — Wrong Abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction), [AHA](https://kentcdodds.com/blog/aha-programming): defer speculative abstraction; optimize for change. [Karpathy Guidelines](https://github.com/multica-ai/andrej-karpathy-skills) is a community adaptation, not an official Karpathy skill.
- [Turborepo repository organization](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository): conventional apps/packages and public exports; use the pattern without adopting the runner.

## Alternatives
Flat cohesive workspace vs grouped provider-per-package structure. Separate packages improve independent distribution/deployment or dependency isolation but increase coordination. Internal modules are sufficient for ordinary cohesive behavior.

## Recommendation
Flat apps/packages, one Convex package, selective extraction. Preserve real seams and native behavior. Extract for independent installation, deployment, distribution, reuse, isolation or proven complexity; never for aesthetics. Mature extensible systems are future references, not starting templates.

## Limitations
Prior Exa/GitHub research snapshot, 2026-11-26; stars and trees not freshly verified in migration. Star threshold chosen by assistant. No repository cloned or executed; no compatibility or security validation. See repository links above and [original Convex notes](../../archive/M0/research-sources/convex-recommendations.md). Original notes are AI-generated leads, not verified evidence.
