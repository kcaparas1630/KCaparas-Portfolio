"use client";

import { useSyncExternalStore } from "react";

const reducedMotion = "(prefers-reduced-motion: reduce)";

function subscribe(listener: () => void) {
  const query = globalThis.matchMedia(reducedMotion);

  query.addEventListener("change", listener);

  return () => {
    query.removeEventListener("change", listener);
  };
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => globalThis.matchMedia(reducedMotion).matches,
    () => false,
  );
}
