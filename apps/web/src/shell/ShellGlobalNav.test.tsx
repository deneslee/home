import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
  Outlet,
} from '@tanstack/react-router';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vite-plus/test';
import { MantineProvider } from '@mantine/core';
import { ShellGlobalNav } from './ShellGlobalNav';

afterEach(() => vi.restoreAllMocks());

function renderNavigation() {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const root = createRootRoute({
    component: () => (
      <MantineProvider env="test">
        <ShellGlobalNav sidebarOpen onToggleSidebar={() => {}} />
        <Outlet />
      </MantineProvider>
    ),
  });
  const home = createRoute({
    getParentRoute: () => root,
    path: '/',
    component: () => <h1>Home page</h1>,
  });
  const settings = createRoute({
    getParentRoute: () => root,
    path: '/settings',
    component: () => <h1>Settings page</h1>,
  });
  const router = createRouter({
    routeTree: root.addChildren([home, settings]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });
  render(<RouterProvider router={router} />);
}

test('the dropdown and Spotlight both navigate to entries in the host navigation config', async () => {
  renderNavigation();
  fireEvent.click(await screen.findByRole('button', { name: 'Browse' }));
  fireEvent.click(await screen.findByRole('menuitem', { name: 'Settings' }));
  expect(await screen.findByRole('heading', { name: 'Settings page' })).toBeVisible();

  fireEvent.keyDown(document.body, { key: 'k', ctrlKey: true });
  const search = await screen.findByRole('textbox', { name: 'Find a page' });
  fireEvent.change(search, { target: { value: 'Home' } });
  await waitFor(() =>
    expect(screen.queryByText('Settings', { exact: true })).not.toBeInTheDocument()
  );
  fireEvent.keyDown(search, { key: 'Enter', code: 'Enter' });
  expect(await screen.findByRole('heading', { name: 'Home page' })).toBeVisible();
});
