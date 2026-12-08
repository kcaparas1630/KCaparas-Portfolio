import type { Theme, ThemeFix } from "bottega-ui/tokens";
import type { AppliedRestyleAnswer } from "../model/restyle";

const fixableFields: Record<string, (theme: Theme, colour: string) => Theme> = {
  "text.colour": (theme, colour) => ({
    ...theme,
    text: { ...theme.text, colour },
  }),
  "text.mutedColour": (theme, colour) => ({
    ...theme,
    text: { ...theme.text, mutedColour: colour },
  }),
  "border.colour": (theme, colour) => ({
    ...theme,
    border: { ...theme.border, colour },
  }),
  "colours.primary": (theme, colour) => ({
    ...theme,
    colours: { ...theme.colours, primary: colour },
  }),
  "colours.error": (theme, colour) => ({
    ...theme,
    colours: { ...theme.colours, error: colour },
  }),
};

function applyFix(theme: Theme, { field, to }: ThemeFix): Theme {
  const setColour = Object.hasOwn(fixableFields, field)
    ? fixableFields[field]
    : undefined;

  return setColour === undefined ? theme : setColour(theme, to);
}

export function appliedTheme(answer: AppliedRestyleAnswer): Theme {
  return answer.kind === "fixed"
    ? answer.fixes.reduce(applyFix, answer.theme)
    : answer.theme;
}
