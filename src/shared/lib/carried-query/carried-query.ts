"use client";

import { useSyncExternalStore } from "react";

const thisSite = "https://this.site";

export function withCarriedQuery(href: string, query: string): string {
  if (query === "" || !href.startsWith("/") || href.startsWith("//")) {
    return href;
  }

  const url = new URL(href, thisSite);

  for (const [name, value] of new URLSearchParams(query)) {
    url.searchParams.set(name, value);
  }

  return `${url.pathname}${url.search}${url.hash}`;
}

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
