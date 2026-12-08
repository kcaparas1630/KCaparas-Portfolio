import type { ThemeRefusal } from "bottega-ui/tokens";
import { contrastRatio } from "./contrast-ratio";
import { kentColours, type ThemeVariableValues } from "../model/restyle";

const contrastWordsNeed = 4.5;

const siteColour = {
  text: { field: "text.colour", variable: "--color-sign-ink" },
  primary: { field: "colours.primary", variable: "--color-line-yellow" },
} as const;

type SiteColour = (typeof siteColour)[keyof typeof siteColour];

const sitePairs = [
  {
    words: siteColour.primary,
    behind: siteColour.text,
    usedFor: "navigation, page tabs and ink buttons",
  },
] as const;

function colourIn(variables: ThemeVariableValues, colour: SiteColour) {
  const set = variables[colour.variable];

  return { set: set !== undefined, value: set ?? kentColours[colour.variable] };
}

function writtenContrast(ratio: number): string {
  return (Math.floor(ratio * 100) / 100).toFixed(2);
}

export function siteContrastRefusals(
  variables: ThemeVariableValues,
): ThemeRefusal[] {
  return sitePairs.flatMap(({ words, behind, usedFor }) => {
    const wordsColour = colourIn(variables, words);
    const behindColour = colourIn(variables, behind);
    const ratio = contrastRatio(wordsColour.value, behindColour.value);

    if (ratio === undefined || ratio >= contrastWordsNeed) return [];

    const [moved, other] =
      wordsColour.set || !behindColour.set
        ? [
            { ...words, value: wordsColour.value },
            { ...behind, value: behindColour.value },
          ]
        : [
            { ...behind, value: behindColour.value },
            { ...words, value: wordsColour.value },
          ];

    return [
      {
        field: moved.field,
        reason: `${moved.field} ${moved.value} reads at ${writtenContrast(ratio)}:1 against ${other.field} ${other.value}, and this site's ${usedFor} need ${String(contrastWordsNeed)}:1`,
      },
    ];
  });
}
