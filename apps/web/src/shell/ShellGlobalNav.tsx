import { Fragment, useState, type ComponentProps } from 'react';
import { GlobalNav } from '@home/ui';
import { Link, useNavigate } from '@tanstack/react-router';
import { Button, Menu } from '@mantine/core';
import { createSpotlight, Spotlight } from '@mantine/spotlight';
import { navigationGroups, settingsLink, type NavigationItem } from './navigation';

function flattenItems(items: readonly NavigationItem[]): NavigationItem[] {
  return items.flatMap((item) => [item, ...(item.children ? flattenItems(item.children) : [])]);
}

const menuGroups = navigationGroups.map((group) => ({
  label: group.label,
  items: flattenItems(group.items),
}));

function BrowseMenu() {
  function renderItem(item: NavigationItem) {
    return (
      <Menu.Item
        key={item.to}
        leftSection={<span aria-hidden="true">{item.icon}</span>}
        renderRoot={(props) => <Link {...props} to={item.to} activeOptions={{ exact: true }} />}
      >
        {item.label}
      </Menu.Item>
    );
  }

  return (
    <Menu position="bottom-start" width={224} withinPortal>
      <Menu.Target>
        <Button>Browse</Button>
      </Menu.Target>
      <Menu.Dropdown>
        {menuGroups.map((group) => (
          <Fragment key={group.label}>
            <Menu.Label>{group.label}</Menu.Label>
            {group.items.map(renderItem)}
          </Fragment>
        ))}
        <Menu.Divider />
        {renderItem(settingsLink)}
      </Menu.Dropdown>
    </Menu>
  );
}

type PanelControls = Pick<
  ComponentProps<typeof GlobalNav>,
  'sidebarOpen' | 'onToggleSidebar' | 'contextOpen' | 'onToggleContext'
>;

export function ShellGlobalNav(controls: PanelControls) {
  const [[store, spotlight]] = useState(createSpotlight);
  const navigate = useNavigate();

  function toAction(item: NavigationItem) {
    return {
      id: item.to,
      label: item.label,
      leftSection: <span aria-hidden="true">{item.icon}</span>,
      onClick: () => {
        void navigate({ to: item.to });
      },
    };
  }

  return (
    <>
      <GlobalNav {...controls} megaMenu={<BrowseMenu />} onOpenSpotlight={spotlight.open} />
      <Spotlight
        store={store}
        shortcut="mod + K"
        searchProps={{ 'aria-label': 'Find a page', placeholder: 'Find a page' }}
        actions={[
          ...menuGroups.map((group) => ({
            group: group.label,
            actions: group.items.map(toAction),
          })),
          toAction(settingsLink),
        ]}
        nothingFound="No matching pages"
      />
    </>
  );
}
