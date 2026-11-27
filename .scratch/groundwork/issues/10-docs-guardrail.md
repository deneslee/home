# Docs guardrail

Type: grilling
Status: resolved
Blocked by: 04

## Question

Which interim guardrail catches broken doc links and formatting before foundation fast checks/CI exist? Candidates: offline markdown link check (`lychee --offline`, `markdown-link-check`, or `vp`-native option if any) and `vp fmt --check`, run as a pre-commit hook (`setup-pre-commit` skill) and/or in the replacement CI workflow. The template's Yarn CI job currently fails on pnpm. Motivation: a moved `GLOSSARY.md` silently broke `AGENTS.md` and cross-doc links.

## Answer

Grilled 2026-11-27. Applied at implementation.

- Checks: `vp fmt --check` + `lychee --offline` on `**/*.md`.
- No pre-commit hook (no Husky); `setup-pre-commit` not used.
- Both run as steps in the single pnpm CI workflow from [Cleanup decisions](03-cleanup-decisions.md) (`lycheeverse/lychee-action`, `--offline`).
