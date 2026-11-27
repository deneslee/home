# 11 Dependencies

Status: needs-triage
Type: task

Apply [Dependency policy](04-dependency-policy.md).

- `pnpm-workspace.yaml`: catalog `vite`, `vite-plus`, `vitest: 5.1.1`; `minimumReleaseAge: 4320`; delete TanStack DB excludes and duplicate `onlyBuiltDependencies`; quiet TanStack Intent prompt.
- Do not touch deps that [Cleanup](12-impl-cleanup.md) deletes (Storybook, stylelint, visualizer); only catalog fix, pins, bumps.
- `package.json`: Mantine `9.8.2` exact; `jsdom` ^31, `jest-dom` ^8; `packageManager` pnpm, `engines.node >=26`; `.node-version` 26.
- Commit `pnpm-lock.yaml`.
- Optionally `pnpm dlx taze major` (no `-w`) to double-check.

Done: `pnpm install --frozen-lockfile` and typecheck/build/vitest pass on Node 26 (`check`/knip fail until cleanup).
