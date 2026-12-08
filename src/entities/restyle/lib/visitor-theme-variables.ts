import { themeVariables, type Theme } from "bottega-ui/tokens";
import { themeFontFamilies } from "../model/restyle";

export type ThemeVariableValues = Record<`--${string}`, string>;

export function visitorThemeVariables(
  theme: Theme,
  { prefersReducedMotion }: { prefersReducedMotion: boolean },
): ThemeVariableValues | undefined {
  const { motion, ...rest } = theme;
  const answer = themeVariables(
    prefersReducedMotion || motion === undefined ? rest : { ...rest, motion },
    { fontFamilies: themeFontFamilies },
  );

  return answer.accepted ? answer.variables : undefined;
}
