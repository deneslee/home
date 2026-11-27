// @vitest-environment edge-runtime
import { convexTest } from 'convex-test';
import { expect, test } from 'vitest';

import { api } from './convex/_generated/api';
import schema from './convex/schema';

const modules = import.meta.glob('./convex/**/*.{ts,js}');

test('a counter starts at zero and each increment is visible to the next read', async () => {
  const backend = convexTest(schema, modules);

  expect(await backend.query(api.counter.value, {})).toBe(0);

  await backend.mutation(api.counter.increment, {});
  expect(await backend.query(api.counter.value, {})).toBe(1);

  await backend.mutation(api.counter.increment, {});
  expect(await backend.query(api.counter.value, {})).toBe(2);
});
