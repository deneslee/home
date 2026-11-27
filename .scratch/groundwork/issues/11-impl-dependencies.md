# 11 Dependencies

Status: resolved
Type: task

Apply [Dependency policy](04-dependency-policy.md).

- `pnpm-workspace.yaml`: catalog `vite`, `vite-plus`, `vitest: 5.1.1`; `minimumReleaseAge: 4320`; delete TanStack DB excludes and duplicate `onlyBuiltDependencies`; quiet TanStack Intent prompt.
- Do not touch deps that [Cleanup](12-impl-cleanup.md) deletes (Storybook, stylelint, visualizer); only catalog fix, pins, bumps.
- `package.json`: Mantine `9.8.2` exact; `jsdom` ^31, `jest-dom` ^8; `packageManager` pnpm, `engines.node >=26`; `.node-version` 26.
- Commit `pnpm-lock.yaml`.
- Optionally `pnpm dlx taze major` (no `-w`) to double-check.

Done: `pnpm install --frozen-lockfile` and typecheck/build/vitest pass on Node 26 (`check`/knip fail until cleanup).

## Answer

Done 2026-11-27 in `01a8af7`. Catalog `vite`/`vite-plus`/`vitest: 5.1.1`, `minimumReleaseAge: 4320`, TanStack DB excludes and `onlyBuiltDependencies` removed, Mantine `9.8.2`, jsdom ^31, jest-dom ^8, `packageManager: pnpm@12.23.0`, `engines.node >=26`, `.node-version` 26, lockfile committed. Intent prompt quieted with `pnpm approve '!@tanstack/react-router' '!@tanstack/react-start'`, which writes a `permissions: <pkg>: skills: false` block (not `allowBuilds`). taze not run.
