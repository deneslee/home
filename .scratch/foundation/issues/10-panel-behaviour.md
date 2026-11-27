# 10 Sidebar and context bar behaviour

Status: needs-triage
Type: task
Blocked by: 09

Shared panel model for sidebar (left) and context bar (right):
- width: expanded | collapsed (icons);
- hover-expand only while collapsed; temporary overlay, no content shift;
- dock: docked (pushes content) | undocked (overlays, higher z);
- resize only when expanded; min/max; double-click resets.

Reference: Mantine `ResizableAppShell` (`useAppShellResize` via `resize` prop), `CollapseDesktop` (`navbar.collapsed.desktop`/`.mobile`); Lightdash `AppNavigationShell.tsx` for persisted widths (see [reference repo health](../../../docs/research/2026-11-27-reference-repo-health.md)).

Done: ui tests cover state transitions; manual browser check.
