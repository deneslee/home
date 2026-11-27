# Project instructions

## Start here
- Read [Glossary](docs/GLOSSARY.md) first. Then only what the task needs: [Architecture](docs/ARCHITECTURE.md), [Contracts](docs/CONTRACTS.md), [Remaining research](docs/RESEARCH.md), relevant ADRs once any exist in `docs/adr/`.

## Architecture invariants
- Flat cohesive monorepo; hybrid modular organization, reusable UI, cohesive Convex package, minimal core separate from product domain only when justified. Explicit public exports, acyclic dependencies, meaningful mechanically enforced internal seams. Host owns environment-specific composition.
- Native framework APIs first; KISS/YAGNI/AHA, deep modules, deletion test, abstraction and package extraction on evidence. Capability owns interface; defaults and alternatives share guarantees; explicit provider selection, never automatic override. Progressive trusted extensions, not speculative SDK or universal registry.
- Technology preferences in [RESEARCH.md](docs/RESEARCH.md) are not decisions until explicit human approval. Zero-cost constraint does not select a host. Do not change architecture/contracts silently; public contract changes need review.

## Scope and skills
- `docs/ARCHITECTURE.md` is target architecture until code exists; then update it to match verified implementation (see [Glossary](docs/GLOSSARY.md) documentation lifecycle). `docs/PRODUCT.md` only once product/domain work is authorized.

## Agent skills

### Issue tracker

Local markdown under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five canonical labels. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `docs/GLOSSARY.md` + `docs/adr/`. See `docs/agents/domain.md`.

## Library research
- Look up library APIs with Context7 first, then `gh` for the upstream source, then Exa for remaining gaps.

## Verification
- Run `pnpm check` from the workspace root for the fast checks.
