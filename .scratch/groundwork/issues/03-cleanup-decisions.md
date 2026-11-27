# Cleanup decisions

Type: grilling
Status: open
Blocked by: 01

## Question

For each leftover found by Starter health check: remove, keep or rewrite? At least README, CI workflow, `.1.gitignore` vs `.gitignore`, Storybook, stylelint, bundle visualizer, Renovate, `test-utils`, `.vscode`, template components (`Welcome`, `ColorSchemeToggle`).

## Comments

- 2026-11-27 retro: decide first a pnpm CI job (`pnpm install --frozen-lockfile` + `pnpm test`, tracked `pnpm-lock.yaml`), optional pre-commit (`/setup-pre-commit`); it guards the rest. Also platform drift from [Starter health check](01-starter-health-check.md): `.gitattributes` `* text=auto eol=lf`, double-quoted stylelint glob, fmt/knip ignore `*.yaml`/`.agents/`/`.claude/`/`.scratch/`. Note commit `c48ce62` message claims an `apps/web` move that did not happen.
