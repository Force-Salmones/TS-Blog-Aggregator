export function firstOrUndefined<T>(items: T[]) {
  if (items.length === 0) {
    return;
  }
  return items[0];
}

export type Feed = typeof feeds.$inferSelect;

export type User = typeof users.$inferSelect;