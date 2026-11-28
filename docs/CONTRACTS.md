# Contracts

Architectural rules and the public interfaces implemented by the local foundation.

| Boundary | Contract |
|---|---|
| Packages | Explicit public exports; import through declared entry points, no private deep imports (including relative bypasses); acyclic dependencies |
| Modules | Meaningful internal seams; private implementation; no requirement to export every helper |
| UI | Independent of host/product modules and backend internals |
| Core | If present, no host/UI/product or concrete provider dependencies |
| Convex | Cohesive package; consumers use supported public/generated API entry points, not backend implementation files. Separate public vs internal functions; validate arguments; authorize server-side in every function (identity ≠ authorization; route guards insufficient) |
| Runtimes | Explicit execution target; runtime-safe exports/imports; protect secrets, no incompatible execution. Public entry points ≠ permission grants; native runtime/security boundaries |
| Capabilities | Contract owned by capability; small common behavioral interface at deliberate seam + explicit optional capabilities + provider-specific features outside common contract. No universal/giant optional interface |
| Providers | Host owns selection at runtime-appropriate composition points; same contract for default and alternative; validate compatibility before explicit replacement; cardinality per capability |
| Extensions | Trusted executable code only; no sandbox claim. Install/activate ≠ default replacement; core invariants unchanged. Required missing/incompatible provider fails clearly; optional failure isolated where feasible. No silent fallback changing security/data semantics. Persistent data deletion separate from uninstall |

## Foundation interfaces

| Package | Public interface |
|---|---|
| `@home/ui` | Theme, CSS variable resolver, reusable shell and counter components, and shell panel state definitions through the package root |
| `@home/convex/api` | Generated Convex function references. The local fixture exposes `counter.value` and `counter.increment`, each with an empty argument object |
| `@home/convex/dataModel` | Generated, type-only model definitions |

The Convex fixture uses a single counter table and public functions with argument validation. It runs locally without authentication. Product functions that handle protected resources must enforce authorization in Convex.

The host owns theme provider composition, stylesheets and route context. The UI package supplies semantic theme defaults and accepts native Mantine composition where the host needs it. Further public prop restrictions require review.

The host owns persisted desktop preferences. The `home-shell-panels` cookie stores sidebar and context width, collapsed, docked and open values. The root loader validates fields and applies defaults, and the per-request store initializes from the validated snapshot. Phone drawers keep session-only UI state.

## Enforcement
- pnpm and TypeScript resolve package exports. Root Oxlint rejects private package imports, relative imports that escape a package and imports between the host and packages that violate the dependency direction. UI and Convex are independent packages.
- Behavioral compatibility tests at actual replaceable interfaces. Native security mechanisms first; stronger isolation only on evidence. Concrete permissions, migrations, failure handling and lifecycle APIs deferred.
- No extra abstraction or package solely to satisfy a naming convention. Extract where a real boundary warrants it.

## Change
Public contract changes require explicit review/approval; preserve compatibility or handle migration explicitly. Record new consequential decisions as ADRs only when needed. Reversible implementation details stay in code. Update these docs only for meaningful changes.

[Architecture](ARCHITECTURE.md)
