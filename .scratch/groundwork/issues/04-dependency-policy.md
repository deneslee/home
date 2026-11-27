# Dependency policy

Type: grilling
Status: resolved
Blocked by: 02, 03

## Question

How are versions managed? Ranges vs exact pins; take majors now; `minimumReleaseAge`; what goes in the pnpm catalog; `allowBuilds`/`onlyBuiltDependencies`; add foundation deps (Convex, Query adapter, Zustand) now or with their tickets; which deps to add/remove given Cleanup decisions.

## Comments

- 2026-11-27 retro: pin toolchain for local/subagent/cloud parity: `packageManager`, `engines`, `.node-version` 26 (see [Starter health check](01-starter-health-check.md)).

## Answer

Grilled 2026-11-27. All applied at implementation.

- **Versions**: caret ranges; `pnpm-lock.yaml` is the pin. Mantine exact, bumped to `9.8.2`.
- **Majors**: take `jsdom` 31, `@testing-library/jest-dom` 8. Keep `vitest` 5.1.1 (Vite+ pin). stylelint moot (removed).
- **Catalog**: only `vite`, `vite-plus`, `vitest` (fixes missing-entry install failure).
- **`minimumReleaseAge`**: `4320` (3 days). Delete dead TanStack DB `minimumReleaseAgeExclude`.
- **Builds**: keep `allowBuilds` (`esbuild`, `lightningcss`); drop duplicate `onlyBuiltDependencies`; drop esbuild if only Storybook needed it (verify).
- **Toolchain pin**: `packageManager` pnpm, `engines.node >=26`, `.node-version` 26.
- **TanStack Intent**: quiet its prompt in pnpm config; `skills` build not approved.
- **Foundation deps** (Convex, Query adapter, Zustand): added by their own foundation tickets.
- **Updater**: none; run `pnpm dlx taze major` by hand (never `-w`).
