---
id: RES-2026-11-26-authentication
title: Authentication shortlist
status: Open
date: '2026-11-26'
---

# Authentication shortlist


## Question / decision informed
[Q54](../questionnaires/technical-stack-review.md#q54); informs authenticated SSR and backend authorization (Q46, Q49).

## Findings / options
| Candidate | Prior rationale | Verify |
|---|---|---|
| [Convex Auth](https://docs.convex.dev/auth/convex-auth) | Native integration, infrastructure control | Current status, SSR flow and migration |
| [Better Auth + Convex](https://labs.convex.dev/better-auth) | Open source, extensibility; documented integration lead | Adapter, sessions, SSR and migration |
| [Clerk](https://docs.convex.dev/client/tanstack/tanstack-start/clerk) | Managed identity, Start integration | Free terms, identity ownership, lock-in |
| [WorkOS AuthKit](https://docs.convex.dev/auth/authkit/add-to-app) | Managed identity; enterprise options | Actual free tier, personal use, SSR |

Authentication proves identity; authorization determines allowed operation. No permission model, token format or provider abstraction selected. [Convex auth docs](https://docs.convex.dev/auth).

## Provisional recommendation
User selected Convex Auth / Better Auth shortlist, keep managed alternatives. Not a provider decision. Compare security, identity ownership, integration maturity, recovery/session handling, migration, cost and hosting compatibility. Avoid universal auth framework merely for possible provider changes.

## Follow-up and limitations
After starter/runtime compatibility review; use official auth/Start documentation, relevant Convex skills, GitHub/Exa. Produce comparative recommendation and verification plan; no credentials, provisioning or app code. No provider pricing/eligibility or end-to-end auth test verified.
