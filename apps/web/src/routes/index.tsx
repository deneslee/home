import { convexQuery, useConvexMutation } from '@convex-dev/react-query';
import { api } from '@home/convex/api';
import { LiveCounter } from '@home/ui';
import { useMutation, useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { Container, Title } from '@mantine/core';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const { data: count } = useSuspenseQuery(convexQuery(api.counter.value, {}));
  const increment = useMutation({ mutationFn: useConvexMutation(api.counter.increment) });

  return (
    <Container py="xl">
      <Title>home</Title>
      <LiveCounter value={count} onIncrement={() => increment.mutate({})} />
      {increment.isError && <p role="alert">Could not increment the counter.</p>}
    </Container>
  );
}
