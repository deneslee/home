# Contracts

Settled architectural rules. No concrete API signatures, schemas, state/permission model or extension protocol approved. Review now; automate checks as tooling is established.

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

## Enforcement
- Package exports and import graph; check forbidden dependencies, relative deep imports, cycles, meaningful internal/runtime seams. No rule for every folder; exact enforcement tooling open.
- Behavioral compatibility tests at actual replaceable interfaces. Native security mechanisms first; stronger isolation only on evidence. Concrete permissions, migrations, failure handling and lifecycle APIs deferred.
- No extra abstraction or package solely to satisfy a naming convention. Extract where a real boundary warrants it.

## Change
Public contract changes require explicit review/approval; preserve compatibility or handle migration explicitly. Record new consequential decisions as ADRs only when needed. Reversible implementation details stay in code. Update these docs only for meaningful changes.

[Architecture](ARCHITECTURE.md)
