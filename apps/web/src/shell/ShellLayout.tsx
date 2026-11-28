import { ShellFrame, Sidebar, type SidebarGroup } from '@home/ui';
import { Link, Outlet } from '@tanstack/react-router';
import { NavLink } from '@mantine/core';
import { navigationGroups, settingsLink, type NavigationItem } from './navigation';
import { RouteContext } from './RouteContext';
import { ShellGlobalNav } from './ShellGlobalNav';
import { type ShellPanelPreferences } from './shellPanelPreferences';
import { useShellPanels } from './useShellPanels';

function NavigationLink({
  item,
  compact,
  onNavigate,
}: {
  item: NavigationItem;
  compact: boolean;
  onNavigate?: () => void;
}) {
  return (
    <NavLink
      onClick={onNavigate}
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

function toSidebarItem(
  item: NavigationItem,
  compact: boolean,
  onNavigate?: () => void
): SidebarGroup['items'][number] {
  return {
    id: item.to,
    link: <NavigationLink item={item} compact={compact} onNavigate={onNavigate} />,
    children: item.children?.map((child) => toSidebarItem(child, compact, onNavigate)),
  };
}

function ShellSidebar({ compact, onNavigate }: { compact: boolean; onNavigate?: () => void }) {
  const groups: readonly SidebarGroup[] = navigationGroups.map((group) => ({
    label: group.label,
    items: group.items.map((item) => toSidebarItem(item, compact, onNavigate)),
  }));

  return (
    <Sidebar
      compact={compact}
      groups={groups}
      settings={<NavigationLink item={settingsLink} compact={compact} onNavigate={onNavigate} />}
    />
  );
}

export function ShellLayout({ initialPanels }: { initialPanels: ShellPanelPreferences }) {
  const panels = useShellPanels(initialPanels);

  return (
    <ShellFrame
      {...panels}
      globalNav={(controls) => <ShellGlobalNav {...controls} />}
      sidebar={(view) => <ShellSidebar {...view} />}
      context={<RouteContext />}
    >
      <Outlet />
    </ShellFrame>
  );
}
