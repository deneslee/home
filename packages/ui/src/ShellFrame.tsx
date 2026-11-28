import { useState, type ReactNode } from 'react';
import {
  AppShell,
  Burger,
  Button,
  Drawer,
  Group,
  Stack,
  Text,
  useMantineTheme,
} from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import {
  ShellPanel,
  shellPanelWidths,
  type ChangeShellPanel,
  type ShellPanelState,
} from './ShellPanel';

interface PanelControls {
  sidebarOpen: boolean;
  contextOpen: boolean;
  onToggleSidebar: () => void;
  onToggleContext: () => void;
}

interface SidebarView {
  compact: boolean;
  onNavigate?: () => void;
}

interface ShellFrameProps {
  globalNav: ReactNode | ((controls: PanelControls) => ReactNode);
  sidebar: ReactNode | ((view: SidebarView) => ReactNode);
  context: ReactNode;
  sidebarState: ShellPanelState;
  contextState: ShellPanelState;
  onSidebarChange: ChangeShellPanel;
  onContextChange: ChangeShellPanel;
  children: ReactNode;
}

function dockedWidth(panel: ShellPanelState) {
  if (!panel.open || !panel.docked) {
    return 0;
  }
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
  const { breakpoints } = useMantineTheme();
  const phone = useMediaQuery(`(max-width: calc(${breakpoints.sm} - 0.1px))`);
  const [drawer, setDrawer] = useState<{ panel: 'sidebar' | 'context'; open: boolean }>({
    panel: 'sidebar',
    open: false,
  });
  const sidebarOpen = phone ? drawer.open && drawer.panel === 'sidebar' : sidebarState.open;
  const contextOpen = phone ? drawer.open && drawer.panel === 'context' : contextState.open;
  const closeDrawer = () => setDrawer((current) => ({ ...current, open: false }));

  function toggleSidebar() {
    if (phone) {
      setDrawer({ panel: 'sidebar', open: !sidebarOpen });
    } else {
      onSidebarChange({ open: !sidebarOpen });
    }
  }

  function toggleContext() {
    if (phone) {
      setDrawer({ panel: 'context', open: !contextOpen });
    } else {
      onContextChange({ open: !contextOpen });
    }
  }
  return (
    <AppShell
      header={{ height: 56 }}
      navbar={{ width: dockedWidth(sidebarState), breakpoint: 'sm' }}
      aside={{ width: dockedWidth(contextState), breakpoint: 'sm' }}
      padding="md"
    >
      <AppShell.Header>
        {typeof globalNav === 'function'
          ? globalNav({
              sidebarOpen,
              contextOpen,
              onToggleSidebar: toggleSidebar,
              onToggleContext: toggleContext,
            })
          : globalNav}
      </AppShell.Header>
      {!phone && sidebarState.open && (
        <AppShell.Navbar
          id="shell-sidebar"
          component="div"
          visibleFrom="sm"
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
      {!phone && contextState.open && (
        <AppShell.Aside
          id="shell-context"
          aria-label="Context"
          visibleFrom="sm"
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
      {phone && (
        <Drawer
          id={drawer.panel === 'context' ? 'shell-context' : 'shell-sidebar'}
          title={drawer.panel === 'context' ? 'Context' : 'Navigation'}
          position={drawer.panel === 'context' ? 'right' : 'left'}
          size="min(20rem, 88vw)"
          opened={drawer.open}
          closeButtonProps={{ 'aria-label': 'Close panel' }}
          onClose={closeDrawer}
          styles={{
            content: { display: 'flex', flexDirection: 'column' },
            body: { flex: 1, minHeight: 0, overflow: 'auto' },
          }}
        >
          {drawer.panel === 'context'
            ? context
            : typeof sidebar === 'function'
              ? sidebar({ compact: false, onNavigate: closeDrawer })
              : sidebar}
        </Drawer>
      )}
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
    <Group h="100%" px={{ base: 'xs', sm: 'md' }} gap={6} wrap="nowrap">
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
