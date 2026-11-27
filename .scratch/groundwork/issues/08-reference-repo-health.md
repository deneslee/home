# Reference repo health

Type: research
Status: resolved

## Question

Which candidate reference repos are alive and match the stack (TanStack Start 1.x, Convex, Mantine, pnpm monorepo, Vite+)? Candidates: Mantine TanStack Start template, TanStack Trellaux example, Plutus, convex-meetings, template-tanstack-start-convex, Kickstart, create-convex-monorepo, get-convex/turbo-expo-nextjs-clerk-convex-monorepo; plus any better ones found. Per repo: latest commit SHA/date, stack/versions, what it demonstrates (SSR+Convex, auth, monorepo layout, shell UI), overlap.

## Answer

Findings: branch `research/reference-repo-health` (a5eb806), file `docs/research/2026-11-27-reference-repo-health.md`. No repo matches full stack; none targets Node 26.

- Keep: TanStack Trellaux (canonical Convex + Query + SSR router wiring; adapter pinned alpha); Mantine TanStack Start template (Mantine 9.8 + Vite+ config, single app, Yarn); convex-meetings (best real Vite+ + pnpm 12 monorepo: `vp` CI, convex-test, `exports` maps; different data/auth/UI stack); Plutus (narrow: Better Auth SSR token handling).
- Skip: richardsolomou template (duplicate of Trellaux, no tests), Kickstart (stale, pre-1.0), create-convex-monorepo (Turbo generator), turbo-expo-nextjs-clerk (wrong stack).
- New: official Vite+ monorepo template (`voidzero-dev/vite-plus` `packages/cli/templates/monorepo`); Mantine 9.8.2 AppShell examples (`useAppShellResize`, collapsible desktop sidebar; relevant to foundation panel behaviour); Lightdash (Mantine resizable/collapsible persisted sidebar, shell UI only); sc30gsw/cairn (closest single-app match, 0 stars, watch only); Better-Fullstack generator (not evaluated).
- User's own `deneslee/vp-convex-starter` surfaced; not evaluated.
