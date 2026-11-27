import { useState } from 'react';
import { GlobalNav, ShellFrame, Sidebar, type SidebarGroup } from '@home/ui';
import { Link, Outlet } from '@tanstack/react-router';
import { NavLink, Text } from '@mantine/core';
import { navigationGroups, settingsLink, type NavigationItem } from './navigation';

function NavigationLink({ item }: { item: NavigationItem }) {
  return (
    <NavLink
      label={item.label}
      leftSection={<span aria-hidden="true">{item.icon}</span>}
      renderRoot={(props) => <Link {...props} to={item.to} activeOptions={{ exact: true }} />}
    />
  );
}

function toSidebarItem(item: NavigationItem): SidebarGroup['items'][number] {
  return {
    id: item.to,
    link: <NavigationLink item={item} />,
    children: item.children?.map(toSidebarItem),
  };
}

const sidebarGroups: readonly SidebarGroup[] = navigationGroups.map((group) => ({
  label: group.label,
  items: group.items.map(toSidebarItem),
}));

export function ShellLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <ShellFrame
      sidebarOpen={sidebarOpen}
      globalNav={
        <GlobalNav sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      }
      sidebar={<Sidebar groups={sidebarGroups} settings={<NavigationLink item={settingsLink} />} />}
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
