# 14 References and docs guardrail

Status: resolved
Type: task
Blocked by: 12

- Update `Refs` line in [RESEARCH.md](../../../docs/RESEARCH.md) per [Reference selection](09-reference-selection.md): keep Mantine template, Trellaux, convex-meetings, Plutus (Better Auth only); add Vite+ monorepo template, Mantine AppShell examples; drop richardsolomou template. No clones, no pins.
- CI per [Docs guardrail](10-docs-guardrail.md): add `vp fmt --check` and `lychee --offline` (`lycheeverse/lychee-action`) on `**/*.md` to the workflow from [Cleanup](12-impl-cleanup.md) (refs line has no dependency; do it anytime). No pre-commit hook.
- Fix any link breakage lychee finds.

Done: CI green incl. link check.

## Answer

Done 2026-11-27 in `b2f3582`, review fixes `91e79fe`. RESEARCH.md `Refs`: Plutus marked Better Auth only, Vite+ monorepo template and Mantine AppShell examples added, richardsolomou dropped. CI: lychee `--offline` on `./**/*.md` excluding `node_modules`, `.claude`; `vp fmt --check` runs inside `pnpm test` (`vp check`), so no separate step. No breakage found. CI green on `91e79fe`.
