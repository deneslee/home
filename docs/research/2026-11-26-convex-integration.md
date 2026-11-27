---
id: RES-2026-11-26-convex-integration
title: Convex integration and client collections
status: Open
date: '2026-11-26'
---

# Convex integration and client collections


## Question / decision informed
Data authority, reactive reads, client collections, execution, optimism and runtime/API boundaries: [Q42–Q44](../questionnaires/technical-stack-review.md#q42), [Q47–Q49](../questionnaires/technical-stack-review.md#q47). Accepted package organization is distinct from pending integration choices.

## Findings from prior documentation review
- [Convex + Query](https://docs.convex.dev/client/tanstack/tanstack-query/): adapter exposes subscription-backed queries through TanStack Query. Live updates generally replace manual invalidation; external HTTP data retains ordinary refetch/invalidation. Native hooks (including pagination) may coexist. Actions are not reactive queries.
- [Convex + Start](https://docs.convex.dev/client/tanstack/tanstack-start): SSR and loaders supported through adapter; validate provider wiring, hydration and per-request identity. Earlier source material suggests `staleTime: Infinity` or loader-specific `static`, and ~5 minute `gcTime` controlling warm subscription lifetime. Verify exact current defaults and loader semantics; do not enforce unverified constants.
- [Convex runtimes](https://docs.convex.dev/functions/runtimes): queries/mutations run in restricted execution environment; actions can call external services and use Node where suitable. Public/internal functions have different access boundaries. [Best practices](https://docs.convex.dev/understanding/best-practices/).
- [TanStack DB Convex collection](https://tanstack.com/db/latest/docs/collections/convex-collection): documented adapter, reactive local collection joins/filters, optimistic operations. Local query scope depends on exposed backend data; client multi-call transaction does not imply backend atomicity. Avoid overlapping optimistic mechanisms. Original Convex Ask AI transcript lacked DB coverage; this later documentation fills that gap.

## Options / provisional recommendation
Convex authority for app-owned data (external system owns its own records); native hooks + official Query integration where useful; selective DB evaluation; Convex-first backend, Start for host concerns; one optimistic owner per operation. Alternatives: native-only hooks, Query-exclusive access, mandatory DB, Start-first orchestration, generalized repository/API layer. User choices Q42–Q44/Q47–Q49 pending review.

## Follow-up and limitations
Review after starter/version matrix. Verify generated references, adapter maturity, subscription identity/lifetime, auth cleanup, collection scope/memory, optimistic rollback, SSR and atomicity. Specify later disposable-data tests, not actual schema/API. Use [Convex llms.txt](https://www.convex.dev/llms.txt), [TanStack llms.txt](https://tanstack.com/llms.txt), [Convex skills](https://docs.convex.dev/ai/agent-skills), relevant Query/DB Intent, GitHub/Exa. No executed integration test.
