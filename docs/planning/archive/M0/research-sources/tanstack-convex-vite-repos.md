# TanStack Convex Vite repos

**Created:** 11/26/2026, 12:23:41 PM
**Updated:** 11/26/2026, 12:54:16 PM
**Exported:** 11/26/2026, 1:04:10 PM
**Link:** [https://chat.deepseek.com/a/chat/s/349cbc8c-dc75-428c-a2d6-dfa97f3c1481](https://chat.deepseek.com/a/chat/s/349cbc8c-dc75-428c-a2d6-dfa97f3c1481)

---

## User
**2026-11-26T11:24:45.448Z**

Find me repos: tanstack start latest, viteplus latest And convex, find atleast 5 repos or more

## DeepSeek
**2026-11-26T11:24:45.445Z**

Here are several GitHub repositories that combine **TanStack Start**, **Convex**, and **Vite+** (or the closely related Vite ecosystem). These projects are actively maintained and serve as excellent references for building full‑stack applications with this stack.

### 1. mashafrancis/plutus
- **Why it fits**: This monorepo explicitly standardizes its tooling on **Vite+** (`vp`). It includes a TanStack Start web app (React + SSR) with a Convex backend, Better Auth integration, Tailwind CSS, and shadcn/ui. The README highlights Vite+ for dev, checks, testing, and builds[reference:0].
- **Repository**: [github.com/mashafrancis/plutus](https://github.com/mashafrancis/plutus)

### 2. saranatour1/convex-meetings
- **Why it fits**: The project description states it is built with **TanStack Start + Convex + Convex Auth v2 + COSS UI**, and it is **built with Vite+** and deployed to Cloudflare Workers. It provides a clear example of a meeting app using the latest toolchain[reference:1].
- **Repository**: [github.com/saranatour1/convex-meetings](https://github.com/saranatour1/convex-meetings)

### 3. richardsolomou/template-tanstack-start-convex
- **Why it fits**: A dedicated full‑stack template that pairs **TanStack Start** with **Convex** for real‑time data. It includes SSR, optimistic updates, and a working todo demo. While it doesn’t mention “Vite+” by name, it uses Vite’s environment variables (e.g., `VITE_CONVEX_URL`) and is a popular starting point for this stack[reference:2].
- **Repository**: [github.com/richardsolomou/template-tanstack-start-convex](https://github.com/richardsolomou/template-tanstack-start-convex)

### 4. Balastrong/kickstart
- **Why it fits**: A TanStack Start playground that integrates **Convex** as the backend (with Clerk for auth) and is deployed on Vercel. It was shared in the Convex community as a practical example of the TanStack Start + Convex combination[reference:3].
- **Repository**: [github.com/Balastrong/kickstart](https://github.com/Balastrong/kickstart)

### 5. TanStack/router – `start-convex-trellaux` example
- **Why it fits**: This is an official example inside the TanStack Router repository. It demonstrates a **TanStack Start** app using **Convex** as the database, mirroring a Trello‑style board. It’s a reliable reference maintained by the TanStack team.
- **Repository**: [github.com/TanStack/router/tree/main/examples/react/start-convex-trellaux](https://github.com/TanStack/router/tree/main/examples/react/start-convex-trellaux)

### 6. adamtrip-solutions/create-convex-monorepo
- **Why it fits**: A CLI generator that scaffolds **Convex** monorepos with multiple frontend options, including **TanStack Start**. It’s useful if you want to spin up a new project that combines these technologies with a typed backend[reference:5].
- **Repository**: [github.com/adamtrip-solutions/create-convex-monorepo](https://github.com/adamtrip-solutions/create-convex-monorepo)

---

**Note on “latest” versions**: All the repositories listed above have recent activity (2026) and reference the current TanStack Start and Convex APIs. The first two (plutus and convex-meetings) explicitly mention **Vite+** in their tooling, while the others use Vite (the underlying build tool) and are still fully compatible with the Vite+ workflow.

## User
**2026-11-26T11:47:30.225Z**

What would be best solution, if I wanted: tanstack start (router, query, db), vite plus(or modern vite, like oxc, oxfmt...), and Mantine for UI, convex. I'd ask ai Todo it, BUT not from scratch, instead using either a starter OR example.

## DeepSeek
**2026-11-26T11:47:30.220Z**

You're in a bit of a “missing puzzle piece” situation: **no single starter combines all four** (TanStack Start + Convex + Mantine + Vite+/Oxc) out of the box. The good news is that two very strong bases exist, and AI can bridge the gap reliably. The best choice depends on which integration you'd rather handle: adding Convex to a Mantine‑ready template, or adding Mantine to a Convex‑ready template.

---

### 🥇 Best Overall Base: Official Mantine Template
**`mantinedev/mantine-tanstack-start-template`**

This is the most reliable starting point for your specific UI and tooling requirements.

*   **What you get directly**: TanStack Start, **Mantine** fully configured (PostCSS, ColorSchemeScript, etc.), and **Vite+** with **Oxlint + Oxfmt** already wired up via `vp`[reference:0].
*   **What AI needs to add**: Only **Convex**. This is a well‑documented, backend‑focused integration. Convex provides an official TanStack Start quickstart[reference:1] and a recommended React Query integration[reference:2], making it straightforward for an AI to add the Convex client, schema, and hooks without disturbing the UI layer.
*   **Why it wins**: You avoid fighting PostCSS, Mantine theming, and the Oxc formatter/linter setup. The foundation is exactly what you asked for on the frontend and tooling side.

---

### 🥈 Strong Alternative: Convex‑First Template
**`richardsolomou/template-tanstack-start-convex`**

If you prefer a ready‑made Convex + TanStack Query + SSR integration.

*   **What you get directly**: TanStack Start + **Convex** with real‑time sync, optimistic updates, and a working demo[reference:3]. The TanStack Query integration is likely already in place, which aligns with your “router, query, db” requirement.
*   **What AI needs to add**: **Mantine** and **Vite+ tooling**. You'd need to install `@mantine/core`/`@mantine/hooks`, configure PostCSS, and optionally add Oxlint/Oxfmt. The template currently uses Tailwind + shadcn[reference:4], so the AI would need to swap the styling layer—slightly more involved than the Convex addition.
*   **When to pick this**: If Convex’s real‑time patterns and Query integration are the most complex part for you, and you’re comfortable letting AI handle the UI library swap.

---

### ⚠️ What About `plutus`?
**`mashafrancis/plutus`** already combines TanStack Start, Convex, and **Vite+** (`vp` for dev, checks, build)[reference:5]. However, it uses **Tailwind + shadcn**, not Mantine. Replacing the entire UI layer is usually harder than adding a backend, so it’s less ideal as a base for your specific UI requirement.

---

### 💡 Recommendation for Your AI Prompt
Go with the **Official Mantine Template** and instruct your AI to:

1.  Scaffold from `mantinedev/mantine-tanstack-start-template`.
2.  Integrate Convex following the official TanStack Start quickstart (`npx convex dev`, add `ConvexProvider`, create `convex/schema.ts` and functions).
3.  Wire up the Convex + TanStack Query integration as recommended in the Convex docs[reference:6].
4.  Keep the existing Vite+ (Oxlint/Oxfmt) and Mantine setup untouched.

This gives you the exact UI library, the modern Vite+ toolchain, and a clean path to add the Convex backend with minimal friction.

## User
**2026-11-26T11:54:00.932Z**

Now, I did mention tanstack start, router, query and db. I know convex does handle queries etc. What would I have to consider

## DeepSeek
**2026-11-26T11:54:00.926Z**

You're right to flag that overlap—it's the single most important architectural decision in this stack. Convex isn't just a database; it's a **reactive backend** that pushes live query results to the client over WebSocket[reference:0]. TanStack Query, on the other hand, is a client-side cache for *request/response* data. When you put them together via the official `@convex-dev/react-query` adapter, you get the best of both, but you need to be deliberate about who "owns" what.

Here’s what you have to consider before instructing an AI to build this.

### 🧭 Decide Your Data Ownership Model (The Core Rule)

The clearest convention is a **separation of state**:

- **Backend entity data** (your Convex tables, users, messages, todos): Let **Convex reactive queries** own this. They are the default for live, database-backed state[reference:1].
- **External / non-Convex API data**: Use **TanStack Query** for third-party APIs or services that aren’t Convex[reference:2].

When you do use TanStack Query with Convex data, you go through the adapter, which turns a Convex subscription into a TanStack Query-compatible query[reference:3]. The mental model shifts from "caching a fetch" to "subscribing to a live source through a cache-shaped interface."

### ⚙️ Configure the Adapter Correctly (The Non-Obvious Settings)

The adapter handles most of the wiring, but two settings are critical and counter-intuitive if you're used to plain TanStack Query:

1.  **`staleTime` must be `Infinity`**: Convex data is *never stale*—the server proactively pushes updates. The adapter enforces this, but you should know *why* so your AI doesn't "fix" it later by adding a finite stale time[reference:4][reference:5].
2.  **`gcTime` controls subscription lifetime**: After the last component using a Convex query unmounts, the subscription stays alive for `gcTime` (default ~5 minutes). This is useful for fast back-navigation, but if you're debugging why data appears instantly, check whether a prior page left a subscription warm[reference:6][reference:7].

You also need the standard setup: a `ConvexQueryClient` connected to your `QueryClient`, with the Convex `queryKeyHashFn` and `queryFn` set as defaults[reference:8][reference:9].

### 🖥️ Plan for SSR and Loader Prefetching

This is where TanStack Start earns its keep. Convex + TanStack Query + TanStack Start is described as the "sweet spot" by Convex's own docs[reference:10].

- **Use `useSuspenseQuery` for SSR**: It kicks off the Convex query during the initial server render. After hydration, the browser **resumes the live subscription** from where SSR left off—no loading flash, no redundant fetch[reference:11].
- **Prefetch in route loaders**: TanStack Start loaders are isomorphic (run on server and client). You can use `ensureQueryData` in a loader to warm the cache *before* the component renders, which is ideal for protected Convex queries that need auth context primed first[reference:12][reference:13].
- **Auth before loaders**: Convex auth is an implicit argument to every query. If a loader fires before the Convex auth provider mounts, the query may run unauthenticated. You'll need a pattern to "prime" the Convex client with auth in the root `beforeLoad` or use a helper like `syncConvexAuthForStartLoader`[reference:14].

### 🔄 Adjust Your Mutation & Invalidation Habits

With plain TanStack Query, you manually invalidate queries after a mutation. **With Convex, you usually don't.** When a mutation succeeds, Convex automatically updates every affected live query subscription; there is no need to call `queryClient.invalidateQueries()` for Convex data[reference:15][reference:16].

- **For Convex mutations**: Use `useConvexMutation` (or wrap it in `useMutation`). The reactive queries update on their own.
- **For non-Convex external data**: TanStack Query's normal invalidation still applies.

This means your AI prompt should explicitly say: *"Do not add manual invalidation for Convex-backed queries; only invalidate non-Convex external queries."*

### ⚠️ Know the Boundaries & Beta Status

- The `@convex-dev/react-query` adapter is **beta**. Not every Convex React hook feature is available through the TanStack Query interface; you can drop down to native Convex hooks (e.g., `usePaginatedQuery`) alongside TanStack hooks when needed[reference:17][reference:18].
- TanStack Start itself is in **Release Candidate** at the time of writing, so expect some churn[reference:19].
- **Convex Actions are not reactive**. If you use an action as a query through the adapter, you lose the live-push behavior and fall back to normal TanStack Query refetching[reference:20].

### 💎 Summary for Your AI Prompt

When you tell the AI to build from the Mantine starter and add Convex, include these constraints:

> "Use **Convex reactive queries as the default** for all backend/database data. Use **TanStack Query only for external, non-Convex APIs**. Wire them via `@convex-dev/react-query` with `staleTime: Infinity`. Use `useSuspenseQuery` for SSR and `ensureQueryData` in TanStack Start loaders for prefetching. Do **not** manually invalidate Convex queries after mutations. Handle auth priming before protected loaders run. Keep Mantine and Vite+/Oxc untouched."

This turns the "overlap" from a risk into a deliberate two-lane architecture: Convex owns live backend state, TanStack Query owns everything else, and TanStack Start orchestrates SSR and loaders across both.

