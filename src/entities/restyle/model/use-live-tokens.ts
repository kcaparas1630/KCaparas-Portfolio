"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

export const themeTokens = [
  { field: "text.colour", variable: "--color-sign-ink", kind: "colour" },
  {
    field: "text.mutedColour",
    variable: "--color-timetable-grey",
    kind: "colour",
  },
  { field: "text.fontFamily", variable: "--font-house", kind: "font" },
  {
    field: "background.page",
    variable: "--color-stone-ground",
    kind: "colour",
  },
  {
    field: "background.panel",
    variable: "--color-panel-white",
    kind: "colour",
  },
  { field: "border.colour", variable: "--color-ink-edge", kind: "colour" },
  { field: "border.radius", variable: "--radius-control", kind: "length" },
  { field: "colours.primary", variable: "--color-line-yellow", kind: "colour" },
  { field: "colours.error", variable: "--color-signal-red", kind: "colour" },
] as const;

export type TokenVariable = (typeof themeTokens)[number]["variable"];

export type LiveTokens = Partial<Record<TokenVariable, string>>;

function readTokens(scope: Element | null): string {
  if (scope === null) return "";

  const style = getComputedStyle(scope);

  return themeTokens
    .map(({ variable }) => style.getPropertyValue(variable).trim())
    .join("\n");
}

export function useLiveTokens(scope: () => Element | null): LiveTokens {
  const subscribe = useCallback(
    (listener: () => void) => {
      const element = scope();

      if (element === null) return () => undefined;

      const observer = new MutationObserver(listener);

      observer.observe(element, {
        attributes: true,
        attributeFilter: ["style", "class"],
      });

      return () => {
        observer.disconnect();
      };
    },
    [scope],
  );
  const snapshot = useSyncExternalStore(
    subscribe,
    () => readTokens(scope()),
    () => "",
  );

  return useMemo(() => {
    if (snapshot === "") return {};

    const values = snapshot.split("\n");

    return Object.fromEntries(
      themeTokens.map(({ variable }, index) => [variable, values[index] ?? ""]),
    );
  }, [snapshot]);
}
