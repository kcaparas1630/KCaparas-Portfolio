"use client";

import type { Theme } from "bottega-ui/tokens";
import { useMemo } from "react";
import { useCarriedQuery } from "@/shared/lib/carried-query";
import { decodeTheme, themeParameter } from "../lib/theme-in-url";

export function useThemeInUrl(): Theme | undefined {
  const query = useCarriedQuery();

  return useMemo(() => {
    const value = new URLSearchParams(query).get(themeParameter);

    return value === null ? undefined : decodeTheme(value);
  }, [query]);
}
