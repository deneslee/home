# Remaining research

The [architecture](ARCHITECTURE.md) records the local workspace and verified commands. The following choices depend on future product and deployment requirements.

| Area | Open questions |
|---|---|
| Convex and Query | When protected routes exist, verify authorization before protected preload, session cleanup and subscriptions on sign-out. Check pagination and cache lifetimes when a real data module needs them. |
| TanStack DB | Evaluate only for a concrete data module. Verify joins, transaction boundary, optimistic writes, rollback, memory and authorization behavior. |
| App and server | Choose SSR and optimistic updates per feature as real data and interactions arrive. Keep one owner per optimistic operation. |
| Auth | Compare Convex Auth, Better Auth, Clerk and WorkOS against identity ownership, session handling, server-side authorization, migrations and free terms. |
| Hosting | Compare Convex Free and a compatible free Start host. Confirm limits, eligibility, expiration, credit use, domains and backups. Evaluate self-hosting and student offers under the zero-recurring-cost constraint. |
| Configuration | Define configuration for hosted environments once a host is selected. Keep browser-public settings apart from server secrets and Convex credentials. Verify isolation of data and credentials by environment. |
| Quality | Revisit visual and browser automation, codegen drift and deeper dependency checks when existing checks leave a concrete gap. |
| Agent tooling | Expand fresh-session discovery checks to other runners if needed. Verify editor-specific instruction precedence and configuration when introducing another integration. |
| Extensions | Revisit runtime feasibility, compatibility, trust, installation and recovery when an actual contribution requires them. |

## Source entry points

- [Convex with TanStack Query](https://docs.convex.dev/client/tanstack/tanstack-query/), [Convex with Start](https://docs.convex.dev/client/tanstack/tanstack-start), [TanStack DB Convex adapter](https://tanstack.com/db/latest/docs/collections/convex-collection), [Start execution model](https://tanstack.com/start/latest/docs/framework/react/guide/execution-model)
- [Convex Auth](https://docs.convex.dev/auth/convex-auth), [Better Auth integration](https://labs.convex.dev/better-auth), [Clerk with Start](https://docs.convex.dev/client/tanstack/tanstack-start/clerk), [WorkOS with Start](https://docs.convex.dev/auth/authkit/add-to-app)
- [Convex pricing](https://www.convex.dev/pricing), [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [Vercel Hobby](https://vercel.com/docs/plans/hobby), [Student Pack](https://education.github.com/pack), [Azure Students](https://azure.microsoft.com/en-us/free/students), [Start hosting](https://tanstack.com/start/latest/docs/framework/react/guide/hosting)
- [Selective SSR](https://tanstack.com/start/latest/docs/framework/react/guide/selective-ssr), [Start import protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection), [Convex Components](https://docs.convex.dev/components/authoring)

Record new findings as the relevant module needs them. Move approved decisions into [Architecture](ARCHITECTURE.md) or [Contracts](CONTRACTS.md).
