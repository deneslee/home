# 04 Host to Convex live data

Status: needs-triage
Type: task
Blocked by: 03, 05

Wire `ConvexQueryClient` + `QueryClient` + `ConvexProvider` + `setupRouterSsrQueryIntegration` in `apps/web/src/router.tsx` per Convex TanStack Start quickstart. Convex URL from env (local deployment).

One route reads via query and writes via mutation, rendering an `@home/ui` component.

Reference: Trellaux `src/router.tsx` (`gh api repos/TanStack/router/contents/examples/react/start-convex-trellaux/src/router.tsx`): `new ConvexQueryClient(url)`; `QueryClient` with `queryKeyHashFn: convexQueryClient.hashFn()`, `queryFn: convexQueryClient.queryFn()`; `convexQueryClient.connect(queryClient)`; router `context: { queryClient }`; `Wrap` with `ConvexProvider client={convexQueryClient.convexClient}`; `setupRouterSsrQueryIntegration`. Use current `@convex-dev/react-query`, not Trellaux's alpha pin.

Done: two browser tabs; write in one appears live in the other; SSR render has no hydration error; host test covers route rendering with mocked client.
