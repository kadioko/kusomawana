/**
 * A stack or a queue of values. Both add at the back of the list, so items[length - 1] is the last item added.
 * A stack removes from the back (last in, first out). A queue removes from the front (first in, first out).
 */
export interface Collection {
  kind: "stack" | "queue";
  items: string[];
}

export function addItem(collection: Collection, value: string): Collection {
  return { ...collection, items: [...collection.items, value] };
}

/** Removes the item that comes out next. Returns null for the removed value when the collection is empty. */
export function removeItem(collection: Collection): { collection: Collection; removed: string | null } {
  if (collection.items.length === 0) return { collection, removed: null };
  if (collection.kind === "stack") {
    const items = collection.items.slice(0, -1);
    return {
      collection: { ...collection, items },
      removed: collection.items[collection.items.length - 1],
    };
  }
  const [removed, ...rest] = collection.items;
  return { collection: { ...collection, items: rest }, removed };
}
