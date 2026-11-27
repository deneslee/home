# Architecture

**Target architecture, not current implementation.** Structural principles settled; stack integration and data ownership remain provisional/open. Extension mechanisms deferred.

## Workspace

Monorepo from day one. Hybrid: technical packages + cohesive application modules. Flat packages initially; group only when needed.

```text
apps/
  web/                 # host, routing, composition, application modules
packages/
  ui/                  # reusable presentation
  convex/              # one cohesive backend package
    convex/            # schema, functions, private modules, _generated
    src/               # consumer-facing runtime entry points IF needed
    package.json       # public exports
  core/                # ONLY when a shared mechanism earns extraction
```

Illustrative internal paths; create no empty packages/directories.

```mermaid
flowchart TD
  H[Host / apps/web] --> U[packages/ui]
  H --> B[packages/convex]
  H -. if justified .-> C[packages/core]
```

Arrows = conceptual dependencies, not runtime calls. See [Contracts](CONTRACTS.md).

| Boundary | Owns | Excludes |
|---|---|---|
| Host | Routing, app composition, providers, app-specific modules and UI | Reusable package internals |
| UI | Reusable presentation, components, eventual theme/design system | Product rules, host imports, backend internals |
| Convex | Native backend functions, schema, persistence implementation, backend modules | Host/UI code, generic backend-neutral facade |
| Core (optional) | Proven shared technical mechanisms | Product domain, host, concrete provider selection |

Product modules live in appropriate host/backend locations; no separate domain package until justified. Physical placement follows ownership and runtime, not uniform folder templates.

## Module design
- Deep modules: small meaningful interface, substantial private behavior; test through interface. Interface = behavior, errors, guarantees, ordering, configuration and performance, not just types.
- Optimize locality (concentrated change/knowledge) and leverage (behavior per unit of interface). Deletion test: remove wrappers whose complexity disappears rather than moves to callers. Module ≠ package.
- Native before custom; concrete before generic; direct before indirect; composition before framework. Combine Pocock, Karpathy community guidelines, KISS, YAGNI, AHA and native framework guidance.
- Extract only for meaningful reuse, independent installation/distribution/deployment or dependency/runtime isolation. A known replacement requirement can justify a seam before a second implementation exists.
- One cohesive `packages/convex`, NOT `packages/convex-search`, `packages/convex-storage`, etc. Internal capability modules first → local Convex Components when isolation needed → distributed Components when justified.
- Initially one Convex deployment per application environment. Environment strategy remains open.
- Mechanical checks for meaningful module/package/runtime boundaries; exact tooling open.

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
