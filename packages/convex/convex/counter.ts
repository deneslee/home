import { mutation, query } from './_generated/server';

export const value = query({
  args: {},
  handler: async (ctx) => {
    const counter = await ctx.db.query('counters').unique();
    return counter?.value ?? 0;
  },
});

export const increment = mutation({
  args: {},
  handler: async (ctx) => {
    const counter = await ctx.db.query('counters').unique();
    if (counter) {
      await ctx.db.patch(counter._id, { value: counter.value + 1 });
    } else {
      await ctx.db.insert('counters', { value: 1 });
    }
  },
});
