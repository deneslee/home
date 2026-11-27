import { defaultShellPanelState, GlobalNav, ShellFrame, Sidebar } from '@home/ui';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, test, vi } from 'vite-plus/test';
import { MantineProvider } from '@mantine/core';

test('frames the current page with global controls and grouped navigation', () => {
  const toggleSidebar = vi.fn();
  const openSpotlight = vi.fn();

  render(
    <MantineProvider>
      <ShellFrame
        sidebarState={defaultShellPanelState}
        contextState={defaultShellPanelState}
        onSidebarChange={vi.fn()}
        onContextChange={vi.fn()}
        globalNav={
          <GlobalNav
            sidebarOpen
            onToggleSidebar={toggleSidebar}
            onOpenSpotlight={openSpotlight}
            megaMenu={<button type="button">Browse</button>}
          />
        }
        sidebar={
          <Sidebar
            groups={[
              {
                label: 'Workspace',
                items: [
                  {
                    id: 'home',
                    link: <a href="/">Home</a>,
                    children: [{ id: 'notes', link: <a href="/notes">Notes</a> }],
                  },
                ],
              },
            ]}
            settings={<a href="/settings">Settings</a>}
          />
        }
        context={<p>Page details</p>}
      >
        <h1>Current page</h1>
      </ShellFrame>
    </MantineProvider>
  );

  const header = screen.getByRole('banner');
  fireEvent.click(within(header).getByRole('button', { name: 'Toggle navigation' }));
  fireEvent.click(within(header).getByRole('button', { name: 'Search' }));
  expect(toggleSidebar).toHaveBeenCalledOnce();
  expect(openSpotlight).toHaveBeenCalledOnce();
  expect(within(header).getByRole('button', { name: 'Browse' })).toBeVisible();

  const nav = screen.getByRole('navigation', { name: 'Sidebar' });
  expect(within(nav).getByRole('group', { name: 'Workspace' })).toHaveTextContent('HomeNotes');
  expect(within(nav).getByRole('link', { name: 'Notes' })).toHaveAttribute('href', '/notes');
  expect(within(nav).getByRole('link', { name: 'Settings' })).toHaveAttribute('href', '/settings');
  expect(screen.getByRole('complementary', { name: 'Context' })).toHaveTextContent('Page details');
  expect(within(screen.getByRole('main')).getByRole('heading')).toHaveTextContent('Current page');
});
