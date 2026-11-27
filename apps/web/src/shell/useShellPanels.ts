import { useState } from 'react';
import { defaultShellPanelState, type ShellPanelState } from '@home/ui';

export function useShellPanels() {
  const [sidebarState, setSidebar] = useState(defaultShellPanelState);
  const [contextState, setContext] = useState(defaultShellPanelState);

  return {
    sidebarState,
    contextState,
    onSidebarChange: (change: Partial<ShellPanelState>) =>
      setSidebar((panel) => ({ ...panel, ...change })),
    onContextChange: (change: Partial<ShellPanelState>) =>
      setContext((panel) => ({ ...panel, ...change })),
  };
}
