# Dependency policy

Type: grilling
Status: open
Blocked by: 02, 03

## Question

How are versions managed? Ranges vs exact pins; take majors now; `minimumReleaseAge`; what goes in the pnpm catalog; `allowBuilds`/`onlyBuiltDependencies`; add foundation deps (Convex, Query adapter, Zustand) now or with their tickets; which deps to add/remove given Cleanup decisions.

## Comments

- 2026-11-27 retro: pin toolchain for local/subagent/cloud parity: `packageManager`, `engines`, `.node-version` 26 (see [Starter health check](01-starter-health-check.md)).
