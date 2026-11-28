import { clampShellPanelWidth, defaultShellPanelState, type ShellPanelState } from '@home/ui';
import { createServerFn } from '@tanstack/react-start';
import { getCookie, setResponseHeader } from '@tanstack/react-start/server';

export const shellPanelCookieName = 'home-shell-panels';

export interface ShellPanelPreferences {
  sidebarState: ShellPanelState;
  contextState: ShellPanelState;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function panelState(value: unknown): ShellPanelState {
  const defaults = defaultShellPanelState;
  if (!isRecord(value)) {
    return defaults;
  }

  return {
    width:
      typeof value.width === 'number' && Number.isFinite(value.width)
        ? clampShellPanelWidth(value.width)
        : defaults.width,
    collapsed: typeof value.collapsed === 'boolean' ? value.collapsed : defaults.collapsed,
    docked: typeof value.docked === 'boolean' ? value.docked : defaults.docked,
    open: typeof value.open === 'boolean' ? value.open : defaults.open,
  };
}

export const loadShellPanelPreferences = createServerFn().handler((): ShellPanelPreferences => {
  setResponseHeader('Cache-Control', 'private, no-store');
  const cookie = getCookie(shellPanelCookieName);

  let preferences: unknown;
  if (cookie) {
    try {
      preferences = JSON.parse(cookie);
    } catch {
      // An invalid cookie falls back to the default layout.
    }
  }

  return {
    sidebarState: panelState(isRecord(preferences) ? preferences.sidebarState : undefined),
    contextState: panelState(isRecord(preferences) ? preferences.contextState : undefined),
  };
});
