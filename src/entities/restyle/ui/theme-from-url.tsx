"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { carryQuery } from "@/shared/lib/carried-query";
import { usePrefersReducedMotion } from "@/shared/lib/reduced-motion";
import { decodeTheme, themeParameter } from "../lib/theme-in-url";
import { visitorThemeVariables } from "../lib/visitor-theme-variables";

export function ThemeFromUrl() {
  const value = useSearchParams().get(themeParameter);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const theme = value === null ? undefined : decodeTheme(value);
    const variables =
      theme === undefined
        ? undefined
        : visitorThemeVariables(theme, { prefersReducedMotion });

    if (value === null || variables === undefined) {
      carryQuery("");

      return;
    }

    const { style } = document.documentElement;
    const names = Object.keys(variables);

    for (const [name, setting] of Object.entries(variables)) {
      style.setProperty(name, setting);
    }

    carryQuery(new URLSearchParams({ [themeParameter]: value }).toString());

    return () => {
      for (const name of names) style.removeProperty(name);
    };
  }, [value, prefersReducedMotion]);

  return null;
}
