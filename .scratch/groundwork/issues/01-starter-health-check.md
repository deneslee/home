# Starter health check

Type: task
Status: resolved

## Question

On Node 26, what fails and what is left over? On a throwaway copy/branch (not the working tree) run `pnpm install`, `build`, `test`, `check`, `typecheck`. List every failure (with error text) and every Yarn/template leftover (files, scripts, CI, docs, config, catalog/override gaps such as missing `vitest` catalog entry, `.node-version` 24).

## Answer

Run 2026-11-27 on Windows 11, Node 26.13.1, pnpm 12.23.0, in throwaway clones (scratchpad + short path `%TEMP%\gw`, deleted after). Working tree untouched.

### Failures

| Step | Result | Cause |
|---|---|---|
| `pnpm install` | **fails**: `ERR_PNPM_CATALOG_ENTRY_NOT_FOUND_FOR_SPEC … No catalog entry 'vitest' was found for catalog 'default'` | `vitest: catalog:` in package.json, no `vitest` in catalog. vite-plus 1.8.0 pins `vitest: 5.1.1`; adding `vitest: 5.1.1` to catalog makes install pass. All later steps ran with that patch. |
| `pnpm install` (patched) | passes, warns `Issues with peer dependencies` (storybook wants `vite-plus ^0.1.15 \|\| ^0.2.0`, see Dependency report); 2 packages awaiting `pnpm approve`: `@tanstack/react-router`, `@tanstack/react-start` (`skills`) |
| `build` | passes |
| `typecheck` (`tsc` 7.0.2) | passes |
| `check` (`vp check`) | **fails**: `Found formatting issues in 95 files`. Two causes: (a) 16 template files (`src/`, `.storybook/`, `test-utils/`, root `*.mjs`) fail only on CRLF: `core.autocrlf=true`, no `.gitattributes`; with LF they pass. (b) 79 real oxfmt diffs: 78 `.agents/`/`.claude/` skill files (`agents/openai.yaml` quote style, `dependency-cruiser.config.cjs`) + `pnpm-workspace.yaml` (double quotes, no EOF newline). fmt `ignorePatterns` has `*.yml` not `*.yaml`, and does not ignore agent dirs. |
| `vp lint` (type-aware) | passes at short path. At long scratchpad path: `The system cannot find the path specified. Error running tsgolint` — Windows long-path, environment-only. |
| `stylelint` (via `pnpm run`) | **fails on Windows only**: `NoFilesFoundError: No files matching the pattern "'**/*.css'"` — cmd.exe keeps single quotes. `stylelint "**/*.css"` direct: passes. |
| `knip` | **fails**: `Unused files (2)`: `.agents/skills/setup-ts-deep-modules/dependency-cruiser.config.cjs`, `.claude/skills/…` same. Agent dirs not ignored. |
| `vitest` | passes (1 test) |
| `test` | fails at first step (`check`); its steps run individually above |
| `storybook:build` | passes; Node 26 `DEP0205 module.register() is deprecated`; leaves untracked `storybook-static/` (not in `.gitignore`) |

### Yarn/template leftovers

- **No lockfile tracked**: no `yarn.lock`, no `pnpm-lock.yaml` (generated one shows untracked, not ignored). CI can't frozen-install.
- **No `packageManager`/`engines`** in package.json; pnpm 12 / Node 26 pinned nowhere. `.node-version` = `24.21.0`.
- **CI** `.github/workflows/npm_test.yml`: named "npm test", `corepack enable`, `cache: 'yarn'`, `cache-dependency-path: '**/yarn.lock'`, `run: yarn`, `npm run build`, `npm test`; `node-version-file: .node-version` (24).
- **package.json**: `name: mantine-tanstack-start-template`; `lint` and `test` chain via `npm run`; stylelint glob in single quotes (breaks on Windows).
- **README.md**: template README ("Mantine TanStack Start template"), mentions `yarn vp check --fix`.
- **`.1.gitignore`**: stray full GitHub Node template (Yarn v2, Next, Nuxt, Gatsby…). Holds entries live `.gitignore` lacks: `.output`, `.tanstack`, `.nitro`, `storybook-static`, `.vitest/`, `.stylelintcache`, `*.tsbuildinfo`, `*.log`.
- **`pnpm-workspace.yaml`**: catalog lacks `vitest`; `allowBuilds` and `onlyBuiltDependencies` both list esbuild/lightningcss (redundant); stray `minimumReleaseAgeExclude` TanStack DB entries (see Dependency report).
- **`renovate.json`**: template config, references `vitest`/`vite-plus` pinning.
- **Template app**: `Welcome`, `ColorSchemeToggle`, `Welcome.story.tsx`, `Welcome.test.tsx`; `.storybook` uses `vitest.config.mjs` as Vite config.
- **Fmt/knip config**: no ignore for `.agents/`, `.claude/`, `.scratch/`; `*.yaml` not ignored.
- **TanStack skills approval** pending (`pnpm approve`) — relates to [Agent tooling placement](07-agent-tooling-placement.md) (TanStack Intent).

No fixes decided here; feeds [Cleanup decisions](03-cleanup-decisions.md) and [Dependency policy](04-dependency-policy.md).
