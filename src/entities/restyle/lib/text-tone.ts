import type { Theme } from "bottega-ui/tokens";
import { shownColour } from "./colour-fields";
import { contrastRatio } from "./contrast-ratio";

export type TextTone = "light" | "dark";

export function textTone(theme: Theme): TextTone {
  const text = shownColour(theme, "text.colour");
  const onBlack = contrastRatio(text, "#000000") ?? 0;
  const onWhite = contrastRatio(text, "#ffffff") ?? 0;

  return onBlack > onWhite ? "light" : "dark";
}
