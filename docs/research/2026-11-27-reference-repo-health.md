# Reference repo health

Verified via `gh api` / `npm view` on 2026-11-27. No repos cloned or executed. Patterns, not templates or dependencies. Health = last default-branch commit, not `pushed_at`.

Target stack: TanStack Start 1.x, Convex + `@convex-dev/react-query`, Mantine 9, pnpm workspace monorepo, Vite+ (`vp`), Node 26.

## Current upstream versions (npm registry, 2026-11-27)

| Package | Latest |
|---|---|
| `@tanstack/react-start` | 1.169.7 |
| `@convex-dev/react-query` | 0.1.0 |
| `convex` | 1.51.0 |
| `@mantine/core` | 9.8.2 |
| `vite-plus` | 1.8.0 |
| `pnpm` | 12.23.0 |
| Node 26 | v26.13.1, LTS "Lithium" ([dist index](https://nodejs.org/dist/index.json)) |

**No candidate targets Node 26.** Closest: the official Vite+ monorepo template's `@types/node ^26.6.5`.

## Candidates from the ticket

| Repo | Last commit (default branch) | Stars | Archived | Key versions | Verdict |
|---|---|---|---|---|---|
| [mantinedev/mantine-tanstack-start-template](https://github.com/mantinedev/mantine-tanstack-start-template/tree/f2a4a3b607624919ab11f19ccffabce7b66e5fb0) | `f2a4a3b` 2026-11-22 | 2 | no | Start ^1.168, Mantine 9.8.0, vite-plus 1.0.0 (yarn catalog), TS 7.0.2, yarn 4.18.1, Node 24.21.0 | **Keep**: Mantine + Start + `vp` config |
| [TanStack/router examples/react/start-convex-trellaux](https://github.com/TanStack/router/tree/10b22c276ea785fcc9cc051011a4a1541ec2d0b4/examples/react/start-convex-trellaux) | repo `10b22c2` 2026-11-27; path last human change `49bcd4d` 2026-09-09, later only `ci: Version Packages` bumps | 15381 | no | Start ^1.169.7, react-query adapter `0.0.0-alpha.8`, convex ^1.19, Tailwind 4, Vite 8 | **Keep**: canonical SSR + Convex wiring |
| [mashafrancis/plutus](https://github.com/mashafrancis/plutus/tree/8d926d6a77fe6fe8f83e098c23c570957727162f) | `8d926d6` 2026-09-17 | 1 | no | Start ^1.167.65, react-query 0.1.0, convex ^1.46, Better Auth 1.4.9 + `@convex-dev/better-auth` ^0.12.5, vite-plus 0.3.2, pnpm 12.4.2, shadcn | **Keep (narrow)**: Better Auth SSR token |
| [saranatour1/convex-meetings](https://github.com/saranatour1/convex-meetings/tree/0def43af66156216066596315a92adbbbc1d63e2) | `0def43a` 2026-11-26 | 11 | no | Start 1.169.5, convex ^1.50, `@convex-dev/auth` ^2, TanStack DB rc, vite-plus 1.6.0, pnpm 12.6.0, CI Node 24, shadcn/Base UI | **Keep**: monorepo, `vp`, CI and tests |
| [richardsolomou/template-tanstack-start-convex](https://github.com/richardsolomou/template-tanstack-start-convex/tree/01eacc98ccbcba447ddce9d430b56c4c26eafea4) | `01eacc9` 2026-10-09 | 2 | no | Start ^1.168.59, react-query 0.1.0, convex ^1.46, pnpm 11.15, `engines.node >=24 <25`, Vite 8 (no `vp`) | **Skip**: duplicates trellaux |
| [Balastrong/kickstart](https://github.com/Balastrong/kickstart/tree/85fd99596a085537ad4f4106b2d2860cbf0f8157) | `85fd995` 2025-01-27 | 8 | no | `@tanstack/start` ^1.93 (pre-Vite, `app.config.ts`), React 18, Clerk, adapter alpha.8 | **Skip**: dead, pre-1.0 Start |
| [adamtrip-solutions/create-convex-monorepo](https://github.com/adamtrip-solutions/create-convex-monorepo/tree/9f3359ecd2e97531956a01334108ac2f49800275) | `9f3359e` 2026-09-24 | 8 | no | CLI generator; Turbo; Start template pins 1.168.50 and plain `vite`; convex 1.45; Node >=22.12 | **Skip**: generator, no adapter, no `vp` |
| [get-convex/turbo-expo-nextjs-clerk-convex-monorepo](https://github.com/get-convex/turbo-expo-nextjs-clerk-convex-monorepo/tree/d719f63461d32b1cca9582908146ecaeffaf2145) | `d719f63` 2026-10-28 | 392 | no | Next 16, Expo, Clerk, Turbo 2.9.6, pnpm 10.33, convex ^1.35 | **Skip**: wrong stack |

### Notes per candidate

- **mantine-tanstack-start-template** (official Mantine). Single-app Start with Mantine 9.8.0.
  - Has [`vite.config.mjs`](https://github.com/mantinedev/mantine-tanstack-start-template/blob/f2a4a3b607624919ab11f19ccffabce7b66e5fb0/vite.config.mjs): `defineConfig`/`lazyPlugins` from `vite-plus`, `oxc-config-mantine` fmt/lint, `typeAware`/`typeCheck`.
  - Also has Vitest `test-utils/render.tsx`, Storybook, Knip, and a CI [workflow](https://github.com/mantinedev/mantine-tanstack-start-template/blob/f2a4a3b607624919ab11f19ccffabce7b66e5fb0/.github/workflows/npm_test.yml) running build and test.
  - Gaps: yarn 4 instead of pnpm, [`.node-version`](https://github.com/mantinedev/mantine-tanstack-start-template/blob/f2a4a3b607624919ab11f19ccffabce7b66e5fb0/.node-version) 24.21.0, no Convex, no AppShell, not a monorepo, vite-plus pinned at 1.0.0.
- **trellaux**. [`src/router.tsx`](https://github.com/TanStack/router/blob/10b22c276ea785fcc9cc051011a4a1541ec2d0b4/examples/react/start-convex-trellaux/src/router.tsx) shows the reference pattern:
  - `new ConvexQueryClient(url)`, then `QueryClient` with `queryKeyHashFn`/`queryFn` from the adapter.
  - `convexQueryClient.connect(queryClient)`.
  - `Wrap` with `ConvexProvider`, then `setupRouterSsrQueryIntegration`.
  - Gaps: adapter pinned at alpha.8, no auth, no tests, Tailwind, single app. It is maintained by the upstream monorepo, so it tracks Start releases.
- **plutus**. Layout is `apps/web` plus `packages/{backend,config,env}`, on pnpm with a `vp` catalog.
  - The useful part is the Better Auth SSR wiring:
    - [`auth-server.ts`](https://github.com/mashafrancis/plutus/blob/8d926d6a77fe6fe8f83e098c23c570957727162f/apps/web/src/shared/config/auth-server.ts) uses `convexBetterAuthReactStart` and exports `getToken`/`fetchAuthQuery`.
    - [`__root.tsx`](https://github.com/mashafrancis/plutus/blob/8d926d6a77fe6fe8f83e098c23c570957727162f/apps/web/src/routes/__root.tsx) calls `serverHttpClient?.setAuth(token)` in `beforeLoad`.
    - The `_authenticated` layout route acts as a guard.
  - Gaps:
    - vite-plus 0.3.2 (pre-1.0).
    - `packages/backend/package.json` has no `exports` field.
    - CI is AI-review bots only, and there is 1 test file.
    - Tailwind/shadcn, Effect.
    - Hard-coded Sentry DSN in `router.tsx`.
- **convex-meetings**. The healthiest `vp` monorepo found.
  - Root scripts use `vp run --filter`. [CI](https://github.com/saranatour1/convex-meetings/blob/0def43af66156216066596315a92adbbbc1d63e2/.github/workflows/ci.yml) uses `voidzero-dev/setup-vp`, then `vp check`, `vp run test`, `vp run build`.
  - Backend has many `convex-test` tests. `@meetings/backend` exports `"."`. [`packages/ui/package.json`](https://github.com/saranatour1/convex-meetings/blob/0def43af66156216066596315a92adbbbc1d63e2/packages/ui/package.json) has an explicit subpath `exports` map plus `imports` `#/*`.
  - Shell lives in `layouts/app-shell/{app-header,app-sidebar}.tsx`.
  - **Wrong Convex wiring for us**: [`providers/convex.tsx`](https://github.com/saranatour1/convex-meetings/blob/0def43af66156216066596315a92adbbbc1d63e2/apps/web/src/providers/convex.tsx) uses a plain `ConvexReactClient` + `ConvexAuthProvider` with TanStack DB collections. There is no `@convex-dev/react-query` and no SSR query integration ([`router.tsx`](https://github.com/saranatour1/convex-meetings/blob/0def43af66156216066596315a92adbbbc1d63e2/apps/web/src/router.tsx)).
  - UI is shadcn/Base UI, not Mantine.
- **richardsolomou**. [`router.tsx`](https://github.com/richardsolomou/template-tanstack-start-convex/blob/01eacc98ccbcba447ddce9d430b56c4c26eafea4/src/router.tsx) is nearly identical to trellaux's, with `gcTime`/`defaultPreloadStaleTime` tweaks. It is on adapter 0.1.0.
  - Gaps: no CI workflows, no tests, Node pinned `<25`.
- **kickstart**. Inactive for 22 months on the vinxi-era `@tanstack/start`.
- **create-convex-monorepo**. Its [Start template](https://github.com/adamtrip-solutions/create-convex-monorepo/blob/9f3359ecd2e97531956a01334108ac2f49800275/src/templates/apps/tanstack-start/index.ts) emits plain `vite` + `tanstackStart()`. No react-query adapter was found in that file or in `shared.ts`. The only overlap with our target is the idea of a shared typed Convex backend package.
- **turbo-expo-nextjs-clerk** (official Convex). Alive (Renovate). Its only relevant pattern is `packages/backend` (`@packages/backend`, no `exports`), which Plutus and convex-meetings already cover.

## Better or complementary references found

Searched with `gh search repos`, GitHub code search (`ConvexQueryClient mantine`, `useAppShellResize`) and Exa.

| Repo | Last commit | Stars | What it adds | Verdict |
|---|---|---|---|---|
| [voidzero-dev/vite-plus `packages/cli/templates/monorepo`](https://github.com/voidzero-dev/vite-plus/tree/5cf0b72c8ddedd25b43ee0caf2e5b2f185bdb87e/packages/cli/templates/monorepo) | `5cf0b72` 2026-11-25 | 6673 | Official `vp create` monorepo shape | **Keep (primary for `vp` layout)** |
| [mantinedev/mantine AppShell examples](https://github.com/mantinedev/mantine/tree/9.8.2/apps/mantine.dev/src/app-shell-examples/examples) | `b1aedd7` 2026-11-27 (examples read at tag `9.8.2`) | 32031 | Official `ResizableAppShell`, `ResizableAltLayout`, `CollapseDesktop`, `MobileNavbar` demos | **Keep (primary for shell)** |
| [lightdash/lightdash `AppNavigationShell.tsx`](https://github.com/lightdash/lightdash/blob/7d292cedc6406dfe3e5c09142b6c45ef49cc7fc6/packages/frontend/src/components/AppSidebar/AppNavigationShell.tsx) | `7d292ce` 2026-11-27 | 6256 | Production Mantine 9.7.4 AppShell with resize, collapse and persisted widths | **Keep (shell UI only)** |
| [sc30gsw/cairn](https://github.com/sc30gsw/cairn/tree/989ad6a5f5648fc2d7490345222c5c5accd08e23) | `989ad6a` 2026-11-09 | 0 | Closest single-app exact-stack match | **Keep (watch)** |
| [Marve10s/Better-Fullstack](https://github.com/Marve10s/Better-Fullstack/tree/b6d78c530b611ba52d3baf087a981925340fa7ca) | `b6d78c5` 2026-11-27 | 828 | Generator with Start + Convex + Mantine 9.8.2 + adapter 0.1.0 options | **Skip for now** |
| [manaflow-ai/manaflow](https://github.com/manaflow-ai/manaflow/tree/ab4858e45862c73f431c5f45947b550d10b73f96) | `ab4858e` 2026-09-29 | 1117 | Convex + react-query in a large monorepo | **Skip** |
| [rectangular-labs/vite-plus-monorepo-template](https://github.com/rectangular-labs/vite-plus-monorepo-template/tree/55cf58c1042bc48b80c3d2a91e18019446f06c7b) | `55cf58c` 2026-04-20 | 12 | `vp` monorepo with Start, `packages/ui` exports map | **Skip** |
| [ziedhajsalah/quran-zk](https://github.com/ziedhajsalah/quran-zk/tree/d343b4ae6a0d8867f85a0f4e530eb1e506498abe) | `d343b4a` 2026-04-19 | 0 | Start + Convex adapter + Mantine 8 | **Skip** |
| [dyeoman2/tanstack-start-template](https://github.com/dyeoman2/tanstack-start-template/tree/909d19836ca40d2159e1753823a369c712d11e95) | `909d198` 2026-04-23 | 28 | Start + Convex + Better Auth, Playwright | **Skip** |
| [icflorescu/mantine-start](https://github.com/icflorescu/mantine-start) | pushed 2025-06-17 | 25 | Mantine + Start + tRPC/Drizzle | **Skip** |

### Notes on new finds

- **Vite+ monorepo template**. [`pnpm-workspace.yaml`](https://github.com/voidzero-dev/vite-plus/blob/5cf0b72c8ddedd25b43ee0caf2e5b2f185bdb87e/packages/cli/templates/monorepo/pnpm-workspace.yaml) lists `apps/*`, `packages/*`, `tools/*` and sets `catalogMode: prefer` (`@types/node ^26.6.5`, `typescript ^7.0.2`).
  - [`vite.config.ts`](https://github.com/voidzero-dev/vite-plus/blob/5cf0b72c8ddedd25b43ee0caf2e5b2f185bdb87e/packages/cli/templates/monorepo/vite.config.ts) sets `run.cache: true`, uses the `vite-plus/oxlint-plugin`, and enables `typeCheck`.
  - [`package.json`](https://github.com/voidzero-dev/vite-plus/blob/5cf0b72c8ddedd25b43ee0caf2e5b2f185bdb87e/packages/cli/templates/monorepo/package.json) defines `ready: vp check && vp run -r test && vp run -r build` and `engines.node >=22.18.0`.
  - It has no app content.
- **Mantine AppShell resize**. Resize is native in `@mantine/core`.
  - Added by commit [`93c95b7a23`](https://github.com/mantinedev/mantine/commit/93c95b7a23) on 2026-09-02 ("AppShell: Add resizable sections support").
  - [`use-app-shell-resize.ts`](https://github.com/mantinedev/mantine/blob/9.8.2/packages/@mantine/core/src/components/AppShell/use-app-shell-resize/use-app-shell-resize.ts) exists at tag 9.8.2.
  - The [demo](https://github.com/mantinedev/mantine/blob/9.8.2/apps/mantine.dev/src/app-shell-examples/examples/ResizableAppShell/ResizableAppShell.tsx) combines `useAppShellResize({ navbar: { min, max } })` with `navbar.collapsed.mobile` and the `resize` prop.
- **Lightdash**. `useAppShellResize` with `onResizeEnd` persists widths through `useLocalStorage`, and `onCollapseChange` drives a collapsed state. Separate `collapsed.desktop` handling covers the navbar and aside.
  - Gap: it is a React Router 7.18 SPA with react-query v4, so it is not a reference for Start or Convex.
- **cairn**. Start ^1.168.61, `@convex-dev/react-query` ^0.1.0 + `react-router-ssr-query`, Mantine ^9.6 (core, dates, modals, notifications, spotlight, schedule), Better Auth + `@convex-dev/better-auth` ^0.13, TanStack DB, pnpm 11.8, vite-plus 0.2.1.
  - Its [router](https://github.com/sc30gsw/cairn/blob/989ad6a5f5648fc2d7490345222c5c5accd08e23/src/router.tsx) follows the trellaux pattern.
  - It has a Mantine [`app-shell.tsx`](https://github.com/sc30gsw/cairn/blob/989ad6a5f5648fc2d7490345222c5c5accd08e23/src/components/app-shell.tsx) wrapper, with no resize or collapse.
  - [CI](https://github.com/sc30gsw/cairn/blob/989ad6a5f5648fc2d7490345222c5c5accd08e23/.github/workflows/ci.yml) runs `vp check`, `vp test`, `vp build`. There are many `convex-test` tests and `docs/adr/`.
  - Gaps: single app, not a monorepo, Node 24.17, outdated vite-plus, one author with 0 stars. Bus-factor risk.
- **Better-Fullstack**. It supports Mantine 9.8.2, the adapter 0.1.0 and Start 1.168.60 ([`add-deps.ts`](https://github.com/Marve10s/Better-Fullstack/blob/b6d78c530b611ba52d3baf087a981925340fa7ca/packages/template-generator/src/dependencies/add-deps.ts)). Its Start [`__root.tsx.hbs`](https://github.com/Marve10s/Better-Fullstack/blob/b6d78c530b611ba52d3baf087a981925340fa7ca/packages/template-generator/templates/frontend/react/tanstack-start/src/routes/__root.tsx.hbs) has Mantine and Convex branches. Its vite-plus addon is ^0.2.9.
  - Generated output was not inspected, which would need running the generator.
  - Possible later diff target. It is not a reference today.
- **manaflow**. `apps/client` is a TanStack Router SPA/Electron app, not Start. It uses only `@mantine/hooks` 8, adapter alpha.11, and no `vp`.

## Overlap

- SSR + Convex adapter wiring: trellaux ≈ richardsolomou ≈ cairn ≈ plutus (plus auth). Use trellaux as the source and bump the adapter to 0.1.0.
- `vp` + pnpm monorepo layout, CI and tests: official `vp` template (shape) plus convex-meetings (real app, CI, `convex-test`, `exports` maps). Plutus and rectangular-labs add little on top.
- Mantine + Start + `vp` lint/fmt config: mantine template. Cairn adds Mantine with Convex, single app.
- Shell UI (collapsible/resizable): Mantine official examples plus Lightdash. No Start/Convex repo found uses `useAppShellResize`.
- Auth over SSR: plutus (Better Auth, `convexBetterAuthReactStart`) ≈ cairn. convex-meetings uses Convex Auth, client-side only.

## Recommended keep set

1. trellaux: Convex + Query + SSR router wiring.
2. mantine-tanstack-start-template: Mantine 9 + Start + `vite-plus` config.
3. Vite+ `templates/monorepo`: workspace and catalog shape.
4. convex-meetings: real `vp` monorepo, CI, `convex-test`, package `exports`.
5. Mantine AppShell examples + Lightdash: resizable/collapsible shell.
6. plutus or cairn (pick one, both low-star): Better Auth SSR token flow. Cairn is fresher and closer to the stack (Mantine).

Caveats: no repo matches the whole target. All are on Node 24 or unspecified. `vite-plus` versions range from 0.1.18 to 1.6.0 against the latest 1.8.0. Popularity is not quality. Code search coverage is partial.
