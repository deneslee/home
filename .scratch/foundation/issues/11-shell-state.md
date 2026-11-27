# 11 Shell state persistence

Status: needs-triage
Type: task
Blocked by: 10

Zustand store created per request (no global singleton), initialised from cookie read during SSR (root loader / server fn), writes back to cookie on change. State per panel: width, collapsed, docked, open. Moves to Convex user settings after auth (not now).

Done: reload preserves layout with no first-paint jump or hydration warning; concurrent requests never share state.
