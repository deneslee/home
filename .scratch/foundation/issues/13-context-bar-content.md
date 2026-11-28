# 13 Context bar route contributions

Status: resolved
Type: task
Blocked by: 04, 09

Each route contributes context via TanStack Router `staticData` (title, tabs) plus a route-level component; no custom registry. Header: tabs and/or dropdown. Initial content: current page's loaded data and metadata (e.g. query keys, status, counts from the 04 route).

Done: navigating swaps context bar content; route without contribution shows empty state.

## Answer

Verified in `eaaa809`. The Home route displayed live count and query context. Navigating to Settings produced the empty state.
