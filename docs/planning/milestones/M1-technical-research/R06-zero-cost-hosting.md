---
id: R06
title: Zero-cost hosting and Student Pack
status: planned
questions:
- Q55
- Q56
- Q57
milestone: M1
---

# Zero-cost hosting and Student Pack

## Questions
Compare Convex Free vs self-hosting and Cloudflare/Vercel/Student Pack/Azure; assess hard caps, billing, eligibility, credit expiry, auth, SSR, remote phone access. Recheck dated prices.

## Scope and constraints
Documentation-only investigation. Preserve accepted architecture: cohesive monorepo, one Convex package, native mechanisms first, extraction on evidence. No cloning, provisioning, code, UI or product design.

## Research workflow
- Invoke Pocock [research](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md); use only relevant installed skills/tools: Official pricing/hosting pages; Exa/web; GitHub as needed..
- Verify exact source, date/version/commit, alternatives and limitations; link claims directly to primary sources. If no subagent support, run a focused fresh session; do not claim background work.
- Related historical questions: Q55, Q56, Q57. Do not need the archive to understand this brief.

## Prior findings and candidate direction
Requirements: one initial user, remote desktop/phone browser, $0 recurring cost, GitHub Student Developer Pack available according to user; Azure only if zero cost; no paid fallback approved. Prior candidate pairs: managed [Convex Free](https://www.convex.dev/pricing) + [Cloudflare Workers Free](https://developers.cloudflare.com/workers/platform/pricing/) or [Vercel Hobby](https://vercel.com/docs/plans/hobby). Convex Free differs from usage-billed Starter; Cloudflare runtime/CPU limits and Vercel non-commercial restrictions need current review. [Azure for Students](https://azure.microsoft.com/en-us/free/students) credits are temporary; [Student Pack](https://education.github.com/pack) benefits vary. Self-hosting has operating costs; GitHub Pages static-only, not a full SSR runtime. [Start hosting](https://tanstack.com/start/latest/docs/framework/react/guide/hosting) and [Convex self-hosting](https://docs.convex.dev/self-hosting) alternatives. Compare hard limits, overage/auto-charge, credit expiry, auth, SSR/Node compatibility, remote access, domains, isolation and backup. No provider/plan selected; no eligibility, billing or pricing reverified in migration.

## Evidence required / completion
Zero-cost comparison with billing/limits, recommended deployment pair or explicit blocker; no paid services.
- Record current findings, considered alternatives, recommendation and unresolved limits here. Mark `done` when evidence is sufficient, not when a recommendation is approved.
- If a test/prototype is necessary, record the gap; request separate authorization. No execution or provisioned services in this milestone.

## Sources to verify
- [Convex pricing](https://www.convex.dev/pricing)
- [Cloudflare pricing](https://developers.cloudflare.com/workers/platform/pricing/)
- [Vercel Hobby](https://vercel.com/docs/plans/hobby)
- [GitHub Student Pack](https://education.github.com/pack)
- [Azure Students](https://azure.microsoft.com/en-us/free/students)
- [Start hosting](https://tanstack.com/start/latest/docs/framework/react/guide/hosting)
- [Convex self-hosting](https://docs.convex.dev/self-hosting)
- [Convex local deployments](https://docs.convex.dev/cli/local-deployments)

Prior findings preserved from the earlier session; not newly verified. Current research not started. No final recommendation approved.
