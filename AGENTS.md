# Project instructions

## Start here
- Read [Context](CONTEXT.md) first. Then only what the task needs: [Architecture](docs/ARCHITECTURE.md), [Contracts](docs/CONTRACTS.md), [Remaining research](RESEARCH.md), relevant ADRs once any exist in `docs/adr/`.
- Current authorization: documentation, research and decision review only; no application scaffolding, implementation, UI/product-domain planning, cloning, installs or provisioning without explicit approval in chat. One user, remote desktop/phone access, zero recurring hosting cost; Student Pack reported available; no paid fallback.

## Architecture invariants
- Flat cohesive monorepo; hybrid modular organization, reusable UI, cohesive Convex package, minimal core separate from product domain only when justified. Explicit public exports, acyclic dependencies, meaningful mechanically enforced internal seams. Host owns environment-specific composition.
- Native framework APIs first; KISS/YAGNI/AHA, deep modules, deletion test, abstraction and package extraction on evidence. Capability owns interface; defaults and alternatives share guarantees; explicit provider selection, never automatic override. Progressive trusted extensions, not speculative SDK or universal registry.
- Technology preferences in [RESEARCH.md](RESEARCH.md) are not decisions until explicit human approval. Zero-cost constraint does not select a host. Do not change architecture/contracts silently; public contract changes need review.

## Scope and skills
- Use only relevant skills; tool availability is not authorization. Follow upstream [Pocock skills](https://github.com/mattpocock/skills) as installed (pinned in `skills-lock.json`), not a duplicate installation. Nested/scoped instructions only once real package boundaries exist.
- `docs/ARCHITECTURE.md` is target architecture until code exists; then update it to match verified implementation (see [Context](CONTEXT.md) documentation lifecycle). `docs/PRODUCT.md` only once product/domain work is authorized.

## Agent skills

### Issue tracker

Not configured. Run `/setup-matt-pocock-skills` before using tracker-dependent skills (`to-spec`, `to-tickets`, `triage`, `wayfinder`). See [issue tracker adapter](docs/agents/issue-tracker.md).

### Triage labels

When triaging a record, use the [triage label mapping](docs/agents/triage-labels.md).

### Domain docs

For terminology and ADRs, follow the [single-context domain adapter](docs/agents/domain.md).
