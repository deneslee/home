# 04 Host to Convex live data

Status: resolved
Type: task
Blocked by: 03, 05

Wire `ConvexQueryClient` + `QueryClient` + `ConvexProvider` + `setupRouterSsrQueryIntegration` in `apps/web/src/router.tsx` per Convex TanStack Start quickstart. Convex URL from env (local deployment).

One route reads via query and writes via mutation, rendering an `@home/ui` component.

Done: two browser tabs; write in one appears live in the other; SSR render has no hydration error; host test covers route rendering with mocked client.

## Answer

Implemented in `465d090`. The server-rendered page contained the count. Two browser tabs observed one mutation with no hydration warnings.
