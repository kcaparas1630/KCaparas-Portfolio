import type { Theme, ThemeFix } from "bottega-ui/tokens";
import type { AppliedThemeAnswer } from "../model/restyle";
import { isColourField, withColour } from "./colour-fields";

function applyFix(theme: Theme, { field, to }: ThemeFix): Theme {
  return isColourField(field) ? withColour(theme, field, to) : theme;
}

export function appliedTheme(answer: AppliedThemeAnswer): Theme {
  return answer.kind === "fixed"
    ? answer.fixes.reduce(applyFix, answer.theme)
    : answer.theme;
}
