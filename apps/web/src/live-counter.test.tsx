import { convexQuery } from '@convex-dev/react-query';
import { api } from '@home/convex/api';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, fireEvent, waitFor } from '@test-utils';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import { getFunctionName } from 'convex/server';
import { Route } from './routes/index';

test('renders the live counter and requests an increment', async () => {
  const convexClient = new ConvexReactClient('http://127.0.0.1:3210');
  const increment = vi.spyOn(convexClient, 'mutation').mockResolvedValue(null);
  const queryClient = new QueryClient();
  queryClient.setQueryDefaults(convexQuery(api.counter.value, {}).queryKey, {
    queryFn: async () => 8,
  });

  const HomePage = Route.options.component;
  if (!HomePage) {
    throw new Error('Home page is missing');
  }

  render(
    <ConvexProvider client={convexClient}>
      <QueryClientProvider client={queryClient}>
        <HomePage />
      </QueryClientProvider>
    </ConvexProvider>
  );

  expect(await screen.findByText('8')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Increment' }));
  await waitFor(() => {
    const call = increment.mock.calls.at(0);
    if (!call) {
      throw new Error('No increment mutation was called');
    }
    expect(getFunctionName(call[0])).toBe('counter:increment');
    expect(call[1]).toEqual({});
  });
});
