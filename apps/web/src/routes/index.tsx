import { convexQuery, useConvexMutation } from '@convex-dev/react-query';
import { api } from '@home/convex/api';
import { LiveCounter } from '@home/ui';
import { useMutation, useQuery, useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { getFunctionName } from 'convex/server';

const counterQuery = convexQuery(api.counter.value, {});
import { Container, Text, Title } from '@mantine/core';

export const Route = createFileRoute('/')({
  staticData: {
    contextPanel: {
      title: 'Counter',
      tabs: [
        { id: 'data', label: 'Data', component: CounterContextData },
        { id: 'query', label: 'Query', component: CounterContextQuery },
      ],
    },
  },
  loader: async ({ context }) => {
    await context.queryClient.query({ ...counterQuery, staleTime: 'static' });
  },
  component: HomePage,
});

function HomePage() {
  const { data: count } = useSuspenseQuery(counterQuery);
  const increment = useMutation({ mutationFn: useConvexMutation(api.counter.increment) });

  return (
    <Container py="xl">
      <Title>home</Title>
      <LiveCounter value={count} onIncrement={() => increment.mutate({})} />
      {increment.isError && <p role="alert">Could not increment the counter.</p>}
    </Container>
  );
}

function CounterContextData() {
  const { data: count } = useQuery(counterQuery);

  return <Text size="sm">Count: {count ?? 'Unavailable'}</Text>;
}

function CounterContextQuery() {
  const { status } = useQuery(counterQuery);

  return (
    <>
      <Text size="sm">Query: {getFunctionName(api.counter.value)}</Text>
      <Text size="sm">Status: {status}</Text>
    </>
  );
}
