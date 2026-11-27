---
id: RES-2026-11-26-tanstack-and-zustand
title: TanStack runtime and Zustand
status: Open
date: '2026-11-26'
---

# TanStack runtime and Zustand


## Question / decision informed
[Q45–Q46](../questionnaires/technical-stack-review.md#q45), also Q43, Q47–Q49: local state, SSR, Router loaders and runtime boundaries.

## Findings
[Start execution model](https://tanstack.com/start/latest/docs/framework/react/guide/execution-model), [selective SSR](https://tanstack.com/start/latest/docs/framework/react/guide/selective-ssr), [import protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection) support choosing route rendering and separating server/client imports. [Convex Start integration](https://docs.convex.dev/client/tanstack/tanstack-start) describes SSR plus live browser subscription. Authenticated rendering requires careful request-specific identity/cache isolation; verify exact integration with chosen auth.

[Zustand docs](https://zustand.docs.pmnd.rs/) provide client store patterns; no combined-store SSR experiment has been run. Proposed ownership: React local interaction, Router URL/navigation, Query async data, Convex persistent/reactive backend, optional DB collections, Zustand cross-component client state only. Avoid duplicate backend data in stores.

## Options / provisional recommendation
User selected Zustand initially, contrary to earlier native-state-first recommendation. Preserve this preference pending research; compare with React/Router/native mechanisms and prove actual need/SSR-safe store lifecycle. User selected selective SSR rather than SSR everywhere or SPA-only; confirm with provider/runtime choices.

## Follow-up and limitations
Inspect versions, per-request store construction, hydration, logout/reset, query cache isolation, loaders and protected route timing. Coordinate with [Convex research](2026-11-26-convex-integration.md) and [authentication](2026-11-26-authentication.md). Use scoped [TanStack Intent](https://tanstack.com/intent/latest/docs/overview), Zustand docs, GitHub/Exa and Pocock research. No state ownership or SSR implementation approved.
