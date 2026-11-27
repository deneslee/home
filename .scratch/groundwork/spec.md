# Groundwork implementation plan

Status: needs-triage

Implements the [groundwork map](map.md) destination. Decisions live in the map's tickets; this spec orders them. Terms: [Glossary](../../docs/GLOSSARY.md).

## Done when
- Clean clone → `pnpm install --frozen-lockfile` → `pnpm test` passes on Node 26 + pnpm; no Yarn/template/Storybook leftovers.
- Dependencies current per [Dependency policy](issues/04-dependency-policy.md).
- Agent tooling placed per [Agent tooling placement](issues/07-agent-tooling-placement.md); link script works in Claude Code.
- References and docs guardrail in place.
- Then foundation ticket [Workspace restructure](../foundation/issues/01-workspace-restructure.md) can start.

## Order and parallelism
1. [Dependencies](issues/11-impl-dependencies.md): first; fixes the `vitest` catalog entry so install works.
2. [Cleanup](issues/12-impl-cleanup.md): after 1 (needs working install to run `pnpm test`).
3. [Agent tooling](issues/13-impl-agent-tooling.md): **parallel with 1-2** (touches `.agents/`, `.claude/`, one script, `.gitignore` lines). Only overlap: `.gitignore` and optional `postinstall` in `package.json`; rebase on conflict.
4. [References and docs guardrail](issues/14-impl-references-guardrail.md): `RESEARCH.md` refs line **parallel with anything**; CI link/format steps after 2 (needs the new workflow).

Critical path: 1 → 2 → 4 (CI part). Ticket 13 and the refs line run alongside.

## Notes
- Implement on a `dev` branch (one commit per ticket) and push to `dev`.
- Do not edit `docs/WEBSITE-BUILDER-PROMPT.md`.
- Commit `c48ce62` falsely claims `apps/web`; history untouched, README/ARCHITECTURE must not repeat it.
- Out of scope: foundation tickets, tooling deep dives (see map).
