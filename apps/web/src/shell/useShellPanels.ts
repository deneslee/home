import { useEffect, useState } from 'react';
import { type ShellPanelState } from '@home/ui';
import { createStore, useStore } from 'zustand';
import { shellPanelCookieName, type ShellPanelPreferences } from './shellPanelPreferences';

interface ShellPanels extends ShellPanelPreferences {
  onSidebarChange: (change: Partial<ShellPanelState>) => void;
  onContextChange: (change: Partial<ShellPanelState>) => void;
}

export function useShellPanels(initialPanels: ShellPanelPreferences) {
  const [store] = useState(() =>
    createStore<ShellPanels>()((set) => ({
      ...initialPanels,
      onSidebarChange: (change) =>
        set(({ sidebarState }) => ({ sidebarState: { ...sidebarState, ...change } })),
      onContextChange: (change) =>
        set(({ contextState }) => ({ contextState: { ...contextState, ...change } })),
    }))
  );

  useEffect(
    () =>
      store.subscribe(({ sidebarState, contextState }) => {
        const value = encodeURIComponent(JSON.stringify({ sidebarState, contextState }));
        document.cookie = `${shellPanelCookieName}=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
      }),
    [store]
  );

  return useStore(store);
}
