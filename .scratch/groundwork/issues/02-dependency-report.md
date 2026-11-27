# Dependency report

Type: task
Status: resolved

## Question

What is outdated and what are the compatibility risks? Read-only `pnpm dlx taze major` (no write). Note: TypeScript 7 compatibility with tooling (oxlint type-aware, Knip, Vite+); Mantine 9.8.0 → latest; Vite+ core alias version vs `vite-plus`; stray `minimumReleaseAgeExclude` TanStack DB entries in `pnpm-workspace.yaml` (origin?); peer-dependency conflicts.

## Answer

Run 2026-11-27. **`pnpm dlx taze major` not run**: blocked by agent permission policy (downloads and executes a package). Substitute: `pnpm outdated` + `npm view` on the throwaway install (Starter health check patch: `vitest: 5.1.1` in catalog). For the taze view, run `pnpm dlx taze major` yourself (read-only without `-w`).

### Outdated (installed → latest)

| Package | Installed | Latest | Kind |
|---|---|---|---|
| `@mantine/core`, `@mantine/hooks` | 9.8.0 (exact) | 9.8.2 | patch |
| `@storybook/builder-vite` | 10.6.0 (exact) | 10.6.9 | patch; skewed vs `storybook` 10.6.9 |
| `stylelint` | 17.16.0 | 18.1.0 | **major**; must move with `stylelint-config-standard-scss` 18 (peer `stylelint ^18`) |
| `stylelint-config-standard-scss` | 17.0.0 | 18.0.0 | **major** |
| `jsdom` | 30.1.3 | 31.0.1 | **major**; engines `^22.22.2 \|\| ^24.15.0 \|\| >=26` |
| `@testing-library/jest-dom` | 7.0.1 | 8.0.0 | **major**; peer `vitest >=5 <6` ok |
| `vitest` | 5.1.1 | 5.1.2 | **do not take**: vite-plus 1.8.0 pins `vitest 5.1.1` exactly |

Current at latest: typescript 7.0.2, vite-plus 1.8.0, vite-plus-core 8.3.8001, knip 6.48.0, storybook 10.6.9, react 19.3.1, @tanstack/react-start 1.169.7, @tanstack/react-router 1.170.46, @vitejs/plugin-react 6.3.0, oxc-config-mantine 1.0.3, postcss-preset-mantine 1.18.0, @types/node 26.6.11.

### Compatibility notes

- **TypeScript 7** (observed): `tsc` 7.0.2 typecheck passes; knip 6.48 runs under it; type-aware oxlint passes but runs on vite-plus' bundled `tsrs 7.1.0-beta.tsrs4`, not the project's TypeScript, so project TS version doesn't drive lint.
- **Vite+ alias**: catalog `vite: npm:@voidzero-dev/vite-plus-core@8.3.8001` matches vite-plus 1.8.0's own dependency exactly; aligned. vite-plus also pins oxlint 1.94.0, oxfmt 0.79.0, vitest 5.1.1 family.
- **Mantine 9.8.0 → 9.8.2**: patch only; `postcss-preset-mantine` 1.18.0 already latest.
- **`minimumReleaseAgeExclude` TanStack DB entries** (`@tanstack/db`, `db-ivm`, `query-db-collection`, `react-db`): added in init commit; nothing in the lockfile uses TanStack DB. Dead config; origin unknown beyond that. `minimumReleaseAge` itself is not set in workspace (Renovate has `3 days`).
- **Peer conflicts**: only `storybook@10.6.9` wants `vite-plus ^0.1.15 || ^0.2.0` (installed 1.8.0); build works regardless. `storybook@next` (11.0.0-rc.1) drops the `vite-plus` peer. `@vitejs/plugin-react` peer `oxc-transform-react >=0.152 <0.157` is optional (`peerDependenciesMeta`), so not a conflict. Everything else satisfied (`@storybook/builder-vite` accepts `vite ^8`, plugin-react `vite ^8`, react-start `vite >=8`).

No policy decided here; feeds [Dependency policy](04-dependency-policy.md).
