# 14 References and docs guardrail

Status: needs-triage
Type: task
Blocked by: 12

- Update `Refs` line in [RESEARCH.md](../../../docs/RESEARCH.md) per [Reference selection](09-reference-selection.md): keep Mantine template, Trellaux, convex-meetings, Plutus (Better Auth only); add Vite+ monorepo template, Mantine AppShell examples; drop richardsolomou template. No clones, no pins.
- CI per [Docs guardrail](10-docs-guardrail.md): add `vp fmt --check` and `lychee --offline` (`lycheeverse/lychee-action`) on `**/*.md` to the workflow from [Cleanup](12-impl-cleanup.md) (refs line has no dependency; do it anytime). No pre-commit hook.
- Fix any link breakage lychee finds.

Done: CI green incl. link check.
