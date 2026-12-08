"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { carryQuery } from "@/shared/lib/carried-query";
import { usePrefersReducedMotion } from "@/shared/lib/reduced-motion";
import { applyThemeVariables } from "../lib/apply-theme-variables";
import { textTone } from "../lib/text-tone";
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

    if (value === null || theme === undefined || variables === undefined) {
      carryQuery("");

      return;
    }

    carryQuery(new URLSearchParams({ [themeParameter]: value }).toString());

    const page = document.documentElement;
    const removeVariables = applyThemeVariables(page, variables);

    page.dataset.restyleText = textTone(theme);

    return () => {
      removeVariables();
      delete page.dataset.restyleText;
    };
  }, [value, prefersReducedMotion]);

  return null;
}
