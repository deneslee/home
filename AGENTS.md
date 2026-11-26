# Project instructions

## Start here
- Open the assigned task by path/ID; otherwise use [roadmap](docs/planning/roadmap.md) and the active milestone. Read only the relevant specification, blockers, ADRs and evidence; archive only for provenance.
- Before changing planning records, use [planning skill](.agents/skills/planning/SKILL.md). Run `python .agents/skills/planning/scripts/plan.py --check` before completing planning work.
- Current authorization: documentation, research and decision review only; no application scaffolding, implementation, UI/product-domain planning, cloning, installs or provisioning without separate approval. M3/M4 are future gates. One user, remote desktop/phone access, zero initial recurring hosting cost; Student Pack reported available; no paid fallback.

## Architecture invariants
- Flat cohesive monorepo; hybrid modular organization, reusable UI, cohesive Convex package, minimal core separate from product domain only when justified. Explicit public exports, acyclic dependencies, meaningful mechanically enforced internal seams. Host owns environment-specific composition.
- Native framework APIs first; KISS/YAGNI/AHA, deep modules, deletion test, abstraction and package extraction on evidence. Capability owns interface; defaults and alternatives share guarantees; explicit provider selection, never automatic override. Progressive trusted extensions, not speculative SDK or universal registry. See relevant [ADRs](docs/adr/README.md).
- Q42 onward technology selections remain pending/open/unanswered until explicit human approval. The accepted zero-cost constraint does not select a host. Do not change accepted ADRs silently.

## Scope and skills
- Use only relevant skills; tool availability is not authorization. Follow upstream [Pocock skills](https://github.com/mattpocock/skills) as installed, not a duplicate installation. Complete [T003 tracker smoke test](docs/planning/milestones/M0-technical-foundation-design/T003-configure-and-test-tracker.md) before first research session. Nested instructions belong to future M3 onboarding.
- `docs/ARCHITECTURE.md` describes verified implementation only once it exists; target architecture belongs in the approved specification. `docs/PRODUCT.md` and `docs/GLOSSARY.md` only once product/domain work is authorized.

## Agent skills

### Issue tracker

Track work under `docs/planning/` using the [issue tracker adapter](docs/agents/issue-tracker.md).

### Triage labels

When triaging a record, use the [triage label mapping](docs/agents/triage-labels.md).

### Domain docs

For terminology and ADRs, follow the [single-context domain adapter](docs/agents/domain.md).
