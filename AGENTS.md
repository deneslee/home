# Agent instructions

- Scope: reusable technical foundation only; no product domain, shell/UI design, features, code, deployment or installation until separately authorized. See [current plan](docs/plans/STARTER-BASELINE.md).
- Respect [architecture](docs/ARCHITECTURE.md), [accepted contracts](docs/CONTRACTS.md) and [ADRs](docs/adr/README.md). Hybrid monorepo; cohesive packages, private internals, explicit exports, no cycles. Native APIs first; abstraction and extraction only on evidence. Prefer deep modules, simple direct code and meaningful seams. (Q1–Q5, Q19–Q31.)
- Keep technical core separate from product domain; do not create empty packages, speculative registries, generalized wrappers or duplicated state. (Q7, Q10, Q14, Q26, Q29.)
- No verified repository commands yet. Before executing, inspect the actual scripts and approved toolchain; never assume `dev`, `check`, `test` or `build` exist. Establish verified commands during authorized baseline work.
- Load only task-relevant skills and sources. Research with primary docs and GitHub inspection, not repository cloning during planning. Keep sources dated and linked.
- Research records evidence; ADRs record consequential choices; questionnaires collect human answers. Proposed/open/deferred/unanswered ≠ approved. Use native `docs/adr/` location; update its index with status changes. Keep links valid; document only meaningful changes.
- Stop and ask before any new or changed product, architecture or contract decision. Do not silently override an accepted rule; record approved consequential changes in a new/superseding ADR.

## Agent skills

### Issue tracker

Repo Markdown records are the tracker: plan as map, research, questionnaires, ADRs. Before any publish, fetch, map or resolve step, read [issue tracker](docs/agents/issue-tracker.md); it overrides skill defaults such as `.scratch/`, GitHub issues or research branches. No triage labels.

### Domain docs

Single-context: `docs/adr/` with its index. No `GLOSSARY.md` until a product glossary is approved.
