import type { ReactNode } from 'react';
import { AppShell, Burger, Button, Group, Stack, Text } from '@mantine/core';

interface ShellFrameProps {
  globalNav: ReactNode;
  sidebar: ReactNode;
  context: ReactNode;
  sidebarOpen: boolean;
  children: ReactNode;
}

export function ShellFrame({
  globalNav,
  sidebar,
  context,
  sidebarOpen,
  children,
}: ShellFrameProps) {
  return (
    <AppShell
      header={{ height: 56 }}
      navbar={{
        width: 224,
        breakpoint: 'sm',
        collapsed: { desktop: !sidebarOpen, mobile: !sidebarOpen },
      }}
      aside={{ width: 224, breakpoint: 'sm', collapsed: { mobile: true } }}
      padding="md"
    >
      <AppShell.Header>{globalNav}</AppShell.Header>
      <AppShell.Navbar id="shell-sidebar" component="div" inert={!sidebarOpen} p="sm">
        {sidebar}
      </AppShell.Navbar>
      <AppShell.Aside aria-label="Context" p="sm">
        {context}
      </AppShell.Aside>
      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}

interface GlobalNavProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenSpotlight?: () => void;
  megaMenu?: ReactNode;
}

export function GlobalNav({
  sidebarOpen,
  onToggleSidebar,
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
}

export function Sidebar({ groups, settings }: SidebarProps) {
  return (
    <Stack component="nav" aria-label="Sidebar" h="100%" justify="space-between">
      <Stack gap="md">
        {groups.map((group) => (
          <Stack key={group.label} role="group" aria-label={group.label} gap="xs">
            <Text component="div" size="xs" fw={600} c="dimmed">
              {group.label}
            </Text>
            <SidebarItems items={group.items} />
          </Stack>
        ))}
      </Stack>
      {settings}
    </Stack>
  );
}

function SidebarItems({
  items,
  nested = false,
}: {
  items: readonly SidebarItem[];
  nested?: boolean;
}) {
  return (
    <Stack component="ul" gap={4} m={0} p={0} pl={nested ? 'md' : 0} style={{ listStyle: 'none' }}>
      {items.map((item) => (
        <li key={item.id}>
          {item.link}
          {item.children && <SidebarItems items={item.children} nested />}
        </li>
      ))}
    </Stack>
  );
}
