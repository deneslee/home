# Cleanup decisions

Type: grilling
Status: resolved
Blocked by: 01

## Question

For each leftover found by Starter health check: remove, keep or rewrite? At least README, CI workflow, `.1.gitignore` vs `.gitignore`, Storybook, stylelint, bundle visualizer, Renovate, `test-utils`, `.vscode`, template components (`Welcome`, `ColorSchemeToggle`).

## Comments

- 2026-11-27 retro: decide first a pnpm CI job (`pnpm install --frozen-lockfile` + `pnpm test`, tracked `pnpm-lock.yaml`), optional pre-commit (`/setup-pre-commit`); it guards the rest. Also platform drift from [Starter health check](01-starter-health-check.md): `.gitattributes` `* text=auto eol=lf`, double-quoted stylelint glob, fmt/knip ignore `*.yaml`/`.agents/`/`.claude/`/`.scratch/`. Note commit `c48ce62` message claims an `apps/web` move that did not happen.

## Answer

Grilled 2026-11-27. All "remove" items are deleted at implementation, not now.

- **CI**: replace `npm_test.yml` with one pnpm workflow (Ubuntu): `pnpm/action-setup`, `node-version-file`, `pnpm install --frozen-lockfile`, `pnpm test`. Commit `pnpm-lock.yaml`.
- **Pre-commit**: deferred to [Docs guardrail](10-docs-guardrail.md).
- **Line endings**: add `.gitattributes` `* text=auto eol=lf`; renormalize once.
- **`.gitignore`**: delete `.1.gitignore`; merge `.output`, `.tanstack`, `.nitro`, `.vitest/`, `*.tsbuildinfo`, `*.log` into `.gitignore`.
- **Remove**: Storybook (deps, `.storybook/`, stories, `storybook*` scripts), `renovate.json`, `rollup-plugin-visualizer` + `build:analyze`, template components `Welcome` + `ColorSchemeToggle` (CSS, story, test). Index route becomes a placeholder.
- **stylelint**: removed (deps, `.stylelintrc.json`, `.stylelintignore`, script). Follows from the foundation rule "stylelint only if CSS remains": the only CSS file is `Welcome.module.css`. Makes the stylelint 18 major from [Dependency report](02-dependency-report.md) moot.
- **Keep**: `test-utils` (Mantine render wrapper), `.vscode` minus Storybook/stylelint entries.
- **README**: minimal rewrite: what this is, Node 26 + pnpm prerequisites, link to `AGENTS.md`. No scripts section (`package.json` is the source).
- **Package name**: `home`.
- **Scripts/config**: `npm run` chains become `pnpm run`; fmt + knip ignore `.agents/`, `.claude/`, `.scratch/`; format `pnpm-workspace.yaml` rather than ignoring `*.yaml`. Flag: maybe `vp run` later if its caching helps (not now; `vp run` caching is out of scope).
- **Commit `c48ce62`**: history untouched; implementation plan notes the false `apps/web` claim.
- Test count: removing `Welcome.test.tsx` leaves zero tests; implementation keeps vitest green (placeholder smoke test or `passWithNoTests`), decided in the implementation plan.
