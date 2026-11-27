import { GlobalNav, ShellFrame, Sidebar, type SidebarGroup } from '@home/ui';
import { Link, Outlet } from '@tanstack/react-router';
import { NavLink, Text } from '@mantine/core';
import { navigationGroups, settingsLink, type NavigationItem } from './navigation';
import { useShellPanels } from './useShellPanels';

function NavigationLink({ item, compact }: { item: NavigationItem; compact: boolean }) {
  return (
    <NavLink
      label={compact ? undefined : item.label}
      aria-label={compact ? item.label : undefined}
      title={compact ? item.label : undefined}
      styles={
        compact
          ? {
              root: { justifyContent: 'center', paddingInline: 0 },
              section: { margin: 0 },
              body: { display: 'none' },
            }
          : undefined
      }
      leftSection={<span aria-hidden="true">{item.icon}</span>}
      renderRoot={(props) => <Link {...props} to={item.to} activeOptions={{ exact: true }} />}
    />
  );
}

function toSidebarItem(item: NavigationItem, compact: boolean): SidebarGroup['items'][number] {
  return {
    id: item.to,
    link: <NavigationLink item={item} compact={compact} />,
    children: item.children?.map((child) => toSidebarItem(child, compact)),
  };
}

function ShellSidebar({ compact }: { compact: boolean }) {
  const groups: readonly SidebarGroup[] = navigationGroups.map((group) => ({
    label: group.label,
    items: group.items.map((item) => toSidebarItem(item, compact)),
  }));

  return (
    <Sidebar
      compact={compact}
      groups={groups}
      settings={<NavigationLink item={settingsLink} compact={compact} />}
    />
  );
}

export function ShellLayout() {
  const panels = useShellPanels();

  return (
    <ShellFrame
      {...panels}
      globalNav={
        <GlobalNav
          sidebarOpen={panels.sidebarState.open}
          onToggleSidebar={() => panels.onSidebarChange({ open: !panels.sidebarState.open })}
          contextOpen={panels.contextState.open}
          onToggleContext={() => panels.onContextChange({ open: !panels.contextState.open })}
        />
      }
      sidebar={({ compact }) => <ShellSidebar compact={compact} />}
      context={
        <Text size="sm" fw={600}>
          Context
        </Text>
      }
    >
      <Outlet />
    </ShellFrame>
  );
}
