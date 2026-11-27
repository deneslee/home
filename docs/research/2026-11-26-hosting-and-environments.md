---
id: RES-2026-11-26-hosting-and-environments
title: Hosting, environments and configuration
status: Open
date: '2026-11-26'
---

# Hosting, environments and configuration


## Question / decision informed
[Q55–Q58](../questionnaires/technical-stack-review.md#q55); initial user requirements: one user, zero recurring hosting cost, remote desktop/phone access; GitHub Student Developer Pack available according to user, Azure acceptable only if no cost.

## Findings / options (historical candidates, not current price guarantees)
| Candidate | Role | Trade-off |
|---|---|---|
| [Convex Free](https://www.convex.dev/pricing) | Managed backend | Free limits; distinguish from pay-as-you-go Starter; check overage behavior |
| [Self-hosted Convex](https://docs.convex.dev/self-hosting) | Backend control | Hardware/operations; [local deployments](https://docs.convex.dev/cli/local-deployments) development only |
| [Cloudflare Workers Free](https://developers.cloudflare.com/workers/platform/pricing/) | Start frontend/SSR | CPU/runtime limits; verify dependencies |
| [Vercel Hobby](https://vercel.com/docs/plans/hobby) | Start frontend/SSR | Personal non-commercial eligibility and limits |
| [Student Pack](https://education.github.com/pack) / [Azure Students](https://azure.microsoft.com/en-us/free/students) | Hosting alternatives | Credits temporary; verify eligibility/expiry/billing |
| GitHub Pages | Static hosting | No Start server runtime; only if compatible rendering strategy chosen |

[Start hosting](https://tanstack.com/start/latest/docs/framework/react/guide/hosting) documents multiple deployment targets. Node-compatible baseline was recommended but not selected. No native mobile app or paid fallback required; browser access sufficient.

## Provisional recommendation
Compare managed Convex Free + Cloudflare/Vercel before temporary credits/self-hosting. Q55/Q56 open, neither approved. Q57 preference dev/prod separate, previews on demand; Q58 native per-runtime config with validation, distinguish public vs secret. Verify free quota, hard cap/restriction rather than surprise charges, auth/SSR runtime and environment isolation.

## Follow-up and limitations
Recheck official pricing and terms with dates; user eligibility not verified; no billing account or infrastructure created. Use scoped research, provider docs, Exa and GitHub as needed. Produce zero-cost deployment pair or explicit blocker, including safe quota exhaustion behavior. Coordinate with authentication and version review.
