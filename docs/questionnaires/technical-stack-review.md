---
id: Q-2026-11-27-technical-stack-review
title: Technical stack review
status: Open
date: '2026-11-27'
owner: user
---



# Technical stack review

Confirm or revise after evidence review. Q42–Q54 and Q57–Q58 are selected provisional preferences; Q55–Q56 remain open.

Answer per question: confirm, choose alternative, revise, or explicitly defer. State rationale and evidence; record consequential approved decisions as ADRs. Keep unapproved items open.

## Q42
**Data ownership — Provisional.** Prior preference: Convex authority for app data; explicit authority per source. Alternatives: Convex owns all data / backend-neutral authority. [Evidence / review](../research/2026-11-26-convex-integration.md).

Answer: pending.

## Q43
**Convex + Query — Provisional.** Prior preference: Official adapter + native hooks where useful. Alternatives: Native hooks only / Query exclusively. [Evidence / review](../research/2026-11-26-convex-integration.md).

Answer: pending.

## Q44
**TanStack DB — Provisional.** Prior preference: Evaluate early; adopt selectively on evidence. Alternatives: Mandatory dependency / defer entirely. [Evidence / review](../research/2026-11-26-convex-integration.md).

Answer: pending.

## Q45
**Client state — Provisional.** Prior preference: Include Zustand from the beginning (user preference; earlier recommendation was native state first). Alternatives: Native state first / another store. [Evidence / review](../research/2026-11-26-tanstack-and-zustand.md).

Answer: pending.

## Q46
**Rendering — Provisional.** Prior preference: Selective SSR, retaining Start capabilities. Alternatives: SSR everywhere / SPA-first. [Evidence / review](../research/2026-11-26-tanstack-and-zustand.md).

Answer: pending.

## Q47
**Backend execution — Provisional.** Prior preference: Convex-first backend; Start server for host-specific responsibilities. Alternatives: Start-first orchestration / generic runtime abstraction. [Evidence / review](../research/2026-11-26-convex-integration.md).

Answer: pending.

## Q48
**Optimism — Provisional.** Prior preference: One optimistic owner per operation; no optimism by default. Alternatives: Convex-only / DB-only ownership. [Evidence / review](../research/2026-11-26-convex-integration.md).

Answer: pending.

## Q49
**Runtime/API boundaries — Provisional.** Prior preference: Native boundaries, explicit exports, backend authorization. Alternatives: Universal API/data-access layer. [Evidence / review](../research/2026-11-26-convex-integration.md).

Answer: pending.

## Q50
**Starter — Provisional.** Prior preference: Official Mantine template + selective integration references. Alternatives: Convex-first or official TanStack starter. [Evidence / review](../research/2026-11-26-starter-and-toolchain.md).

Answer: pending.

## Q51
**Package manager — Provisional.** Prior preference: pnpm workspaces. Alternatives: Yarn / Bun. [Evidence / review](../research/2026-11-26-starter-and-toolchain.md).

Answer: pending.

## Q52
**Orchestration — Provisional.** Prior preference: Vite+ first; defer Turbo and Nx. Alternatives: Vite+ plus Turbo/Nx / standalone Vite and Oxc. [Evidence / review](../research/2026-11-26-starter-and-toolchain.md).

Answer: pending.

## Q53
**Dependency versions — Provisional.** Prior preference: Latest compatible releases + reproducible lockfile. Alternatives: Stable only / always latest. [Evidence / review](../research/2026-11-26-starter-and-toolchain.md).

Answer: pending.

## Q54
**Authentication — Provisional.** Prior preference: Convex Auth / Better Auth shortlist, retain managed alternatives. Alternatives: Convex Auth / Better Auth / Clerk / WorkOS / keep open. [Evidence / review](../research/2026-11-26-authentication.md).

Answer: pending.

## Q55
**Convex hosting — Open.** Prior preference: Open; explore further, managed Convex Free candidate. Alternatives: Managed free / self-hosted / other zero-cost option. [Evidence / review](../research/2026-11-26-hosting-and-environments.md).

Answer: pending.

## Q56
**Frontend hosting — Open.** Prior preference: Open; explore further, no Node baseline accepted. Alternatives: Cloudflare Workers Free / Vercel Hobby / student benefits / other zero-cost option. [Evidence / review](../research/2026-11-26-hosting-and-environments.md).

Answer: pending.

## Q57
**Environments — Provisional.** Prior preference: Separate development and production; previews on demand. Alternatives: Staging upfront / local-first. [Evidence / review](../research/2026-11-26-hosting-and-environments.md).

Answer: pending.

## Q58
**Configuration/secrets — Provisional.** Prior preference: Native environment config with validation. Alternatives: Centralized abstraction. [Evidence / review](../research/2026-11-26-hosting-and-environments.md).

Answer: pending.

## Outcome
Record answers here; update [baseline plan](../plans/STARTER-BASELINE.md) and relevant architecture/ADRs only after explicit approval. Archive after resolution; do not preserve duplicated decision content.
