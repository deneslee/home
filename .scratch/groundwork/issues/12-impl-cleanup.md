# 12 Cleanup

Status: needs-triage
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
