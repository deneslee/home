# Docs guardrail

Type: grilling
Status: open
Blocked by: 04

## Question

Which interim guardrail catches broken doc links and formatting before foundation fast checks/CI exist? Candidates: offline markdown link check (`lychee --offline`, `markdown-link-check`, or `vp`-native option if any) and `vp fmt --check`, run as a pre-commit hook (`setup-pre-commit` skill) and/or in the replacement CI workflow. The template's Yarn CI job currently fails on pnpm. Motivation: a moved `GLOSSARY.md` silently broke `AGENTS.md` and cross-doc links.
