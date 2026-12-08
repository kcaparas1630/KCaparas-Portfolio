import type { LiveTokens, TokenVariable } from "../model/use-live-tokens";
import { contrastRatio } from "./contrast-ratio";

export interface ContrastPair {
  words: TokenVariable;
  behind: TokenVariable;
  pair: string;
}

export const pairsOnTheSite: ContrastPair[] = [
  {
    words: "--color-sign-ink",
    behind: "--color-stone-ground",
    pair: "text on the page",
  },
  {
    words: "--color-sign-ink",
    behind: "--color-panel-white",
    pair: "text on panels",
  },
  {
    words: "--color-timetable-grey",
    behind: "--color-panel-white",
    pair: "grey notes on panels",
  },
  {
    words: "--color-signal-red",
    behind: "--color-panel-white",
    pair: "red links on panels",
  },
  {
    words: "--color-line-yellow",
    behind: "--color-sign-ink",
    pair: "the navigation and buttons",
  },
];

export const pairsInTheComponents: ContrastPair[] = [
  {
    words: "--color-sign-ink",
    behind: "--color-stone-ground",
    pair: "labels on the demo's background",
  },
  {
    words: "--color-sign-ink",
    behind: "--color-panel-white",
    pair: "labels on the form panel",
  },
  {
    words: "--color-timetable-grey",
    behind: "--color-panel-white",
    pair: "help text on the form panel",
  },
];

export interface LowestContrast {
  pair: string;
  ratio: number;
}

export function lowestContrast(
  tokens: LiveTokens,
  pairs: ContrastPair[] = pairsOnTheSite,
): LowestContrast | undefined {
  const measured = pairs.flatMap(({ words, behind, pair }) => {
    const ratio = contrastRatio(tokens[words] ?? "", tokens[behind] ?? "");

    return ratio === undefined ? [] : [{ pair, ratio }];
  });

  return measured.reduce<LowestContrast | undefined>(
    (lowest, next) =>
      lowest === undefined || next.ratio < lowest.ratio ? next : lowest,
    undefined,
  );
}
