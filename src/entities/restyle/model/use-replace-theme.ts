"use client";

import type { Theme } from "bottega-ui/tokens";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { themeHref } from "../lib/theme-in-url";

export function useReplaceTheme(): (theme: Theme | undefined) => void {
  const router = useRouter();

  return useCallback(
    (theme: Theme | undefined) => {
      router.replace(themeHref(globalThis.location.href, theme), {
        scroll: false,
      });
    },
    [router],
  );
}
