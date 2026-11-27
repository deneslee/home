import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  RouterProvider,
} from '@tanstack/react-router';
import { fireEvent, render, screen } from '@test-utils';
import { RouteContext } from './RouteContext';

test('shows the active route contribution and clears it on navigation', async () => {
  const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const rootRoute = createRootRoute({
    component: () => (
      <>
        <Link to="/settings">Settings</Link>
        <RouteContext />
      </>
    ),
  });
  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    staticData: {
      contextPanel: {
        title: 'Counter',
        tabs: [{ id: 'data', label: 'Data', component: () => <p>Count: 8</p> }],
      },
    },
  });
  const settingsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/settings',
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([homeRoute, settingsRoute]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });

  render(<RouterProvider router={router} />);

  expect(await screen.findByRole('heading', { name: 'Counter' })).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'Data' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel', { name: 'Data' })).toHaveTextContent('Count: 8');

  fireEvent.click(screen.getByRole('link', { name: 'Settings' }));
  expect(await screen.findByText('No context for this page.')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Counter' })).not.toBeInTheDocument();
  scrollTo.mockRestore();
});
