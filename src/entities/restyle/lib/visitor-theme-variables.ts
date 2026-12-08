import { themeVariables, type Theme } from "bottega-ui/tokens";
import { themeFontFamilies, type ThemeVariableValues } from "../model/restyle";
import { removeMotionVariables } from "./motion-variables";

export function visitorThemeVariables(
  theme: Theme,
  { prefersReducedMotion }: { prefersReducedMotion: boolean },
): ThemeVariableValues | undefined {
  const answer = themeVariables(theme, { fontFamilies: themeFontFamilies });

  if (!answer.accepted) return undefined;

  return prefersReducedMotion
    ? removeMotionVariables(answer.variables)
    : answer.variables;
}
