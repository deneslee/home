# Reference selection and access

Type: grilling
Status: resolved
Blocked by: 07, 08

## Question

Which reference repos to clone into `C:\_DEV\refs\<repo>@<sha>`, and how agents reach them (qartez `add_root`, session add-dir, pointer in AGENTS.md or package-scoped instructions, subagent)? Shallow clone at pinned SHA; update policy.

## Answer

Grilled 2026-11-27. Simplest route: no local clones, no pins, no reference subagent.

- **Access**: the working agent reads references remotely itself: `gh`, GitHub MCP, DeepWiki, Sourcegraph, Context7, whichever is available. Pins aren't durable, so none are recorded.
- **List**: merged into the existing `Refs` line of [RESEARCH.md](../../../docs/RESEARCH.md), no new doc. Implementation updates it from [Reference repo health](08-reference-repo-health.md): keep Mantine template, Trellaux, convex-meetings, Plutus (Better Auth only); add Vite+ monorepo template, Mantine AppShell examples; drop richardsolomou template. A separate doc only if the list outgrows one line, linked from there.
- **Local clone**: only for a very large repo where remote search is too slow, one at a time and named in the list, to avoid duplicates.
- `vp-convex-starter` and the extracts in `C:\_DEV\_refs\home-repo-refs`: none selected; left untouched (outside the repo).
- Note: GitHub MCP is now allowed for reference search, unlike the "skip GitHub MCP plugin" catalog proposal in [Agent tooling placement](07-agent-tooling-placement.md). Use whichever connector the session has; no plugin install.
