# Architecture

The local foundation uses TanStack Start, Mantine and Convex. The host composes the UI and backend packages. Product content, authentication and deployment are follow-on work.

## Workspace

pnpm workspaces and a single lockfile manage the three private packages. The pnpm version is pinned in the root package manifest and the Node version in [`.node-version`](../.node-version). The [host README](../apps/web/README.md) records the starter source and commit.

```text
apps/web/                @home/web
packages/ui/             @home/ui
packages/convex/         @home/convex
```

```mermaid
flowchart TD
  H["Host · @home/web"] --> U["@home/ui"]
  H --> B["@home/convex"]
```

The arrows show workspace dependencies. See [Contracts](CONTRACTS.md) for the import and runtime boundaries.

| Package | Owns |
|---|---|
| `@home/web` | TanStack Start routes, providers, typed navigation, cookie-backed shell settings and route content |
| `@home/ui` | Mantine theme, semantic tokens and component defaults, reusable shell components and the live counter display |
| `@home/convex` | Convex schema, functions, generated API and data model, and the local backend process |

Product modules belong near their host or backend implementation. A technical core package requires a proven shared mechanism.

## Local application

- The root route wraps pages in the shared Mantine shell. Typed navigation drives the sidebar, mega-menu and Spotlight route actions. The active route contributes a context title, tabs and content via Router `staticData`. Home displays the live counter and query status. Settings uses the empty context state.
- On desktop, the sidebar and context bar support open, collapsed, hover-expanded, docked and overlay modes, with resizing when expanded. The root loader reads the desktop panel preferences from a cookie. Each root render creates its own Zustand store from that snapshot, and browser edits write the preferences back to the cookie. Below the Mantine `sm` breakpoint, the shell opens panels in drawers and keeps drawer state in memory.
- The router creates a Convex client and TanStack Query client per request, and integrates Query hydration with TanStack Start. The home route preloads the counter query and sends increments to Convex. Connected browser tabs receive updates through Convex subscriptions.
- The host reads `VITE_CONVEX_URL`. Development defaults to `http://127.0.0.1:3210`. The Convex package runs an anonymous local deployment with ports 3210 and 3211. See the [Convex package README](../packages/convex/README.md).

## Development and checks

| From the workspace root | Result |
|---|---|
| `pnpm install` | Installs the workspace and links package skills for Claude Code |
| `pnpm dev` | Runs the host and Convex in parallel. Use the local URL printed by Vite+ |
| `pnpm check` or `pnpm test` | Runs package typechecking, type-aware lint, format checks, Knip, Vitest and the host build |
| `pnpm --filter @home/web vitest` | Runs browser-like host tests using jsdom |
| `pnpm --filter @home/ui vitest` | Runs shared UI tests using jsdom |
| `pnpm --filter @home/convex vitest` | Runs simulated backend tests using `convex-test` in the edge runtime |

GitHub Actions runs a frozen install and the same fast checks on pushes and pull requests. It also checks Markdown links offline. Live backend and responsive browser checks run separately.

Each package has scoped instructions in [web](../apps/web/AGENTS.md), [UI](../packages/ui/AGENTS.md) and [Convex](../packages/convex/AGENTS.md). Skills are stored in package `.agents/skills` directories. Claude Code exposes Mantine references and local Convex inspection through package-scoped agents. Fresh-session discovery was checked for the UI and Convex packages.

## Module design
- Deep modules: small meaningful interface, substantial private behavior; test through interface. Interface = behavior, errors, guarantees, ordering, configuration and performance, not just types.
- Optimize locality (concentrated change/knowledge) and leverage (behavior per unit of interface). Deletion test: remove wrappers whose complexity disappears rather than moves to callers. Module ≠ package.
- Native before custom; concrete before generic; direct before indirect; composition before framework. Combine Pocock, Karpathy community guidelines, KISS, YAGNI, AHA and native framework guidance.
- Extract only for meaningful reuse, independent installation/distribution/deployment or dependency/runtime isolation. A known replacement requirement can justify a seam before a second implementation exists.
- One cohesive `packages/convex`, NOT `packages/convex-search`, `packages/convex-storage`, etc. Internal capability modules first → local Convex Components when isolation needed → distributed Components when justified.
- The foundation uses one local Convex deployment. Hosted environments remain open.
- Package exports and root lint enforce the current workspace boundaries.

## Composition and replaceability
- Selective replaceability, not total backend agnosticism. Preserve native framework features (Convex transactions, reactivity, typed functions); no universal backend facade.
- Host is composition root; selects concrete providers at environment/runtime-specific composition points. No mixed-runtime registry; share runtime-safe definitions only. Core supplies mechanisms; never depends on host, UI, product or concrete providers.
- Capability owns its contract (may be within its module). No centralized contracts dumping ground. Example: search stays inside Convex; extract a neutral search contract when an alternative is needed, before it depends on Convex internals. Do not split all backend modules into packages.
- Direct imports or explicit dependency injection. No registry/container by default.
- Default and alternative implementations use the same small behavioral contract at replaceable seams; expose optional/provider-specific features explicitly. Provider cardinality per capability; only designated defaults replaceable, core invariants not overridable. See [Contracts](CONTRACTS.md).

## Extension evolution

Direction settled; specific mechanisms deferred. Do not build an extension engine in the foundation.

| Stage | Direction |
|---|---|
| Initial | Ordinary workspace packages, explicit build-time composition/registration when needed; deployment-wide selection |
| Later | Activate already-deployed code at runtime; contextual scope when justified |
| Later | Managed installation/configuration; may require rebuild/redeployment |
| Eventually | Independent versioned distribution/loading where runtime permits |

```mermaid
flowchart LR
  A[Build-time composition] --> B[Runtime activation]
  B --> C[Managed install]
  C --> D[Independent loading]
```

- Potential contributions: new capabilities, alternative providers, connectors/data sources, UI, navigation/routes, commands/actions, lifecycle hooks, designated default replacement. Not initial features.
- Minimal conventions: identity, contribution ownership, execution target, explicit registration. Each capability owns and validates its contribution types; core need not know all types. Native metadata/typed registration first; one authority per metadata field. Manifest only for independent discovery/inspection without code execution. Registry, SDK, protocol only on evidence.
- Extension may combine related contributions with explicit runtime entry points; split for independent deploy/distribution or incompatible runtime/dependencies.
- Shared workspace + native package versions/lockfile initially; versioned distribution with compatibility ranges and behavioral tests when needed. Version compatibility ≠ behavioral compatibility. Protocol compatibility only when necessary; schema migration separate from installation/version negotiation.
- Explicit execution targets: browser, Start server, Convex, external process, pure/shared. No assumption one target can dynamically execute another's code.
- Deployment-wide selection initially, not a permanent global singleton; contextual scope only when justified.
- Distinct lifecycle operations, introduced only as needed: discovery, validation, installation, configuration, activation, deactivation, uninstall. Replacement is explicit. Typed route trees, bundling and Convex function/schema deployment constrain hot loading; installation may require rebuild/redeploy.
- Trusted first-party/third-party executable code only; trusted ≠ sandboxed. Stronger isolation, migration/rollback and permission mechanisms require concrete design. Uninstall must not silently delete persistent data.

Reopen mechanics on concrete demand: runtime feasibility, trust, compatibility, scope, safe migration and recovery. No finalized extension API, manifest, loader, registry or permission model.

## References
[Codebase design](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md) · [YAGNI](https://martinfowler.com/bliki/Yagni.html) · [AHA](https://kentcdodds.com/blog/aha-programming) · [Workspace structure](https://turborepo.dev/docs/crafting-your-repository/structuring-a-repository) · [Convex practices](https://docs.convex.dev/understanding/best-practices/) · [Components](https://docs.convex.dev/components/authoring)

[Karpathy community guidelines](https://github.com/multica-ai/andrej-karpathy-skills) · [Evolutionary design](https://martinfowler.com/articles/designDead.html) · [Wrong abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction)
