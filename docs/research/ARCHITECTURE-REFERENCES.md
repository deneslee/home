# Architecture references

Prior inspection 2026-11-26, not freshly verified. Patterns, not templates or dependencies.

| Repository | Useful pattern |
|---|---|
| [Twenty](https://github.com/twentyhq/twenty/tree/main/packages) | Cohesive front/server packages with internal modules |
| [Directus](https://github.com/directus/directus/tree/main/packages) | Distributed drivers and extension SDK when justified |
| [Medusa](https://github.com/medusajs/medusa/tree/main/packages) | Mature capability/provider ecosystem |
| [Backstage](https://github.com/backstage/backstage/tree/main/packages) | Future dynamic plugin loading |
| [create-t3-turbo](https://github.com/t3-oss/create-t3-turbo/tree/main/packages) | Simple apps/packages conventions |
| [Convex Better Auth](https://github.com/convex/better-auth/tree/main/src) | Multiple integration targets in one library |
| [Markdown Site](https://github.com/waynesutton/markdown-site/tree/main/convex) | Multiple capabilities within one Convex project |
| [React starter kit](https://github.com/michaelshimeles/react-starter-kit) | Centralized Convex integration |

No exact-stack combined Convex/Start repo meeting 500+ stars was found in the prior search; not proof none exists. Popularity not quality. No repositories executed.

## Design methods
- [Pocock codebase-design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md) — depth, deletion test, seams, locality, leverage.
- [Fowler evolutionary design](https://martinfowler.com/articles/designDead.html), [YAGNI](https://martinfowler.com/bliki/Yagni.html), [Metz wrong abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction), [AHA](https://kentcdodds.com/blog/aha-programming) — optimize for change, not speculative reuse.
- [Convex practices](https://docs.convex.dev/understanding/best-practices/), [Components](https://docs.convex.dev/components/authoring) — native helpers before isolated/distributed components.
- [Turborepo workspace structure](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository) — public exports/cohesive packages without requiring Turbo.
