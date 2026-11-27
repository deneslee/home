# 12 Cleanup

Status: resolved
Type: task
Blocked by: 11

Apply [Cleanup decisions](03-cleanup-decisions.md) and [Starter health check](01-starter-health-check.md) fixes.

- Delete: Storybook (deps, `.storybook/`, stories, scripts), `renovate.json`, `rollup-plugin-visualizer` + `build:analyze`, stylelint (deps, `.stylelintrc.json`, `.stylelintignore`, script), `Welcome` + `ColorSchemeToggle` (CSS, story, test), `.1.gitignore` (merge `.output`, `.tanstack`, `.nitro`, `.vitest/`, `*.tsbuildinfo`, `*.log` into `.gitignore`).
- Index route → placeholder. Keep a trivial smoke test (or `passWithNoTests`) so vitest stays green.
- Add `.gitattributes` `* text=auto eol=lf`; renormalize once (own commit).
- `npm run` → `pnpm run` in scripts; fmt + knip ignore `.agents/`, `.claude/`, `.scratch/`; format `pnpm-workspace.yaml`.
- Replace `npm_test.yml` with one pnpm workflow (Ubuntu): `pnpm/action-setup`, `node-version-file`, `pnpm install --frozen-lockfile`, `pnpm test`.
- Drop `esbuild` from `allowBuilds` if only Storybook needed it (verify).
- Keep `test-utils`, `.vscode` minus Storybook/stylelint entries. Minimal README (what, Node 26 + pnpm, link `AGENTS.md`). Package name `home`.

Done: `pnpm install --frozen-lockfile` and `pnpm test` pass.

## Answer

Done 2026-11-27 in `509f8db`, review fixes `91e79fe`. All listed deletions; index route placeholder + `src/smoke.test.tsx`; `.gitattributes` LF. Renormalize made no change (index already LF under `core.autocrlf=true`), so no own commit; working copy refreshed with `git checkout-index --force --all`. `esbuild` kept in `allowBuilds`: vite-plus-core and TanStack Start depend on it. knip ignores only `.agents/**` (+ hook script): `.claude/**`, `.scratch/**` matched nothing. CI: `.github/workflows/ci.yml`. Frozen install + `pnpm test` pass; CI green.
