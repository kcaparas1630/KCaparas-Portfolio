"use client";

import { useSyncExternalStore } from "react";

let carried = "";
const listeners = new Set<() => void>();

export function carryQuery(query: string) {
  if (query === carried) return;

  carried = query;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function useCarriedQuery(): string {
  return useSyncExternalStore(
    subscribe,
    () => carried,
    () => "",
  );
}
