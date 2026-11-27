import type { ReactNode } from 'react';
import { AppShell, Burger, Button, Group, Stack, Text } from '@mantine/core';
import {
  ShellPanel,
  shellPanelWidths,
  type ChangeShellPanel,
  type ShellPanelState,
} from './ShellPanel';

interface ShellFrameProps {
  globalNav: ReactNode;
  sidebar: ReactNode | ((view: { compact: boolean }) => ReactNode);
  context: ReactNode;
  sidebarState: ShellPanelState;
  contextState: ShellPanelState;
  onSidebarChange: ChangeShellPanel;
  onContextChange: ChangeShellPanel;
  children: ReactNode;
}

function dockedWidth(panel: ShellPanelState) {
  if (!panel.open || !panel.docked) return 0;
  return panel.collapsed ? shellPanelWidths.compact : panel.width;
}

export function ShellFrame({
  globalNav,
  sidebar,
  context,
  sidebarState,
  contextState,
  onSidebarChange,
  onContextChange,
  children,
}: ShellFrameProps) {
  return (
    <AppShell
      header={{ height: 56 }}
      navbar={{ width: dockedWidth(sidebarState), breakpoint: 'sm' }}
      aside={{ width: dockedWidth(contextState), breakpoint: 'sm' }}
      padding="md"
    >
      <AppShell.Header>{globalNav}</AppShell.Header>
      {sidebarState.open && (
        <AppShell.Navbar
          id="shell-sidebar"
          component="div"
          withBorder={false}
          w={sidebarState.collapsed ? shellPanelWidths.compact : sidebarState.width}
          zIndex={!sidebarState.docked || sidebarState.collapsed ? 102 : undefined}
        >
          <ShellPanel
            name="sidebar"
            panel={sidebarState}
            onChange={onSidebarChange}
            content={sidebar}
          />
        </AppShell.Navbar>
      )}
      {contextState.open && (
        <AppShell.Aside
          id="shell-context"
          aria-label="Context"
          withBorder={false}
          w={contextState.collapsed ? shellPanelWidths.compact : contextState.width}
          zIndex={!contextState.docked || contextState.collapsed ? 102 : undefined}
        >
          <ShellPanel
            name="context"
            panel={contextState}
            onChange={onContextChange}
            content={({ compact }) => !compact && context}
          />
        </AppShell.Aside>
      )}
      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}

interface GlobalNavProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  contextOpen?: boolean;
  onToggleContext?: () => void;
  onOpenSpotlight?: () => void;
  megaMenu?: ReactNode;
}

export function GlobalNav({
  sidebarOpen,
  onToggleSidebar,
  contextOpen,
  onToggleContext,
  onOpenSpotlight,
  megaMenu,
}: GlobalNavProps) {
  return (
    <Group h="100%" px="md">
      <Burger
        aria-controls="shell-sidebar"
        aria-expanded={sidebarOpen}
        aria-label="Toggle navigation"
        opened={sidebarOpen}
        onClick={onToggleSidebar}
        size="sm"
      />
      {megaMenu}
      <Button disabled={!onOpenSpotlight} onClick={onOpenSpotlight}>
        Search
      </Button>
      {onToggleContext && (
        <Button
          ml="auto"
          aria-controls="shell-context"
          aria-expanded={contextOpen}
          onClick={onToggleContext}
        >
          Context
        </Button>
      )}
    </Group>
  );
}

interface SidebarItem {
  id: string;
  link: ReactNode;
  children?: readonly SidebarItem[];
}

export interface SidebarGroup {
  label: string;
  items: readonly SidebarItem[];
}

interface SidebarProps {
  groups: readonly SidebarGroup[];
  settings: ReactNode;
  compact?: boolean;
}

export function Sidebar({ groups, settings, compact = false }: SidebarProps) {
  return (
    <Stack component="nav" aria-label="Sidebar" h="100%" justify="space-between">
      <Stack gap="md">
        {groups.map((group) => (
          <Stack key={group.label} role="group" aria-label={group.label} gap="xs">
            {!compact && (
              <Text component="div" size="xs" fw={600} c="dimmed">
                {group.label}
              </Text>
            )}
            <SidebarItems items={group.items} compact={compact} />
          </Stack>
        ))}
      </Stack>
      {settings}
    </Stack>
  );
}

function SidebarItems({
  items,
  compact,
  nested = false,
}: {
  items: readonly SidebarItem[];
  compact: boolean;
  nested?: boolean;
}) {
  return (
    <Stack
      component="ul"
      gap={4}
      m={0}
      p={0}
      pl={nested && !compact ? 'md' : 0}
      style={{ listStyle: 'none' }}
    >
      {items.map((item) => (
        <li key={item.id}>
          {item.link}
          {item.children && <SidebarItems items={item.children} compact={compact} nested />}
        </li>
      ))}
    </Stack>
  );
}
