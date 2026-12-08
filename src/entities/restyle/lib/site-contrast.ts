import type { Theme, ThemeFix, ThemeRefusal } from "bottega-ui/tokens";
import { contrastRatio } from "./contrast-ratio";
import { kentColours, type ThemeVariableValues } from "../model/restyle";
import {
  colourOf,
  shownColour,
  withColour,
  type ColourField,
} from "./colour-fields";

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

function hexOf(channels: number[]): string {
  return `#${channels
    .map((channel) => Math.round(channel).toString(16).padStart(2, "0"))
    .join("")}`;
}

function channelsOf(colour: string): number[] {
  return [1, 3, 5].map((start) =>
    Number.parseInt(colour.slice(start, start + 2), 16),
  );
}

function stepsToward(colour: string, end: number, behind: string[]) {
  const from = channelsOf(colour);

  for (let step = 0; step <= 100; step += 1) {
    const moved = hexOf(
      from.map((channel) => channel + ((end - channel) * step) / 100),
    );
    const readable = behind.every(
      (colourBehind) =>
        (contrastRatio(moved, colourBehind) ?? 0) >= contrastWordsNeed,
    );

    if (readable) return { step, moved };
  }

  return undefined;
}

function readableAgainst(colour: string, behind: string[]): string {
  const darker = stepsToward(colour, 0, behind);
  const lighter = stepsToward(colour, 255, behind);
  const nearest = [darker, lighter]
    .filter((found) => found !== undefined)
    .toSorted((one, other) => one.step - other.step)[0];

  return nearest?.moved ?? colour;
}

function mixed(colour: string, other: string, share: number): string {
  const otherChannels = channelsOf(other);

  return hexOf(
    channelsOf(colour).map(
      (channel, index) =>
        channel * share + (otherChannels[index] ?? 0) * (1 - share),
    ),
  );
}

const bottegaBackgrounds = ["#ecece6", "#ffffff"] as const;

const wordFields = [
  "text.colour",
  "text.mutedColour",
  "colours.error",
] as const satisfies ColourField[];

function backgroundsOf(theme: Theme): string[] {
  const page = theme.background?.page;
  const panel = theme.background?.panel;

  return [
    shownColour(theme, "background.page"),
    shownColour(theme, "background.panel"),
    ...(page === undefined ? [bottegaBackgrounds[0]] : []),
    ...(panel === undefined ? [bottegaBackgrounds[1]] : []),
  ];
}

export type ColoursTheFixMoves = "colours left out" | "every colour";

export function fixColoursForSite(
  theme: Theme,
  moves: ColoursTheFixMoves,
): {
  theme: Theme;
  fixes: ThemeFix[];
} {
  const backgrounds = backgroundsOf(theme);
  const fixes: ThemeFix[] = [];
  let fixed = theme;

  const unreadable = (colour: string) =>
    backgrounds.some(
      (behind) => (contrastRatio(colour, behind) ?? 0) < contrastWordsNeed,
    );

  for (const field of wordFields) {
    const set = colourOf(theme, field);
    const shown = shownColour(fixed, field);
    const mayMove = set === undefined || moves === "every colour";

    if (mayMove && unreadable(shown)) {
      const start =
        set ??
        (field === "text.mutedColour"
          ? mixed(
              shownColour(fixed, "text.colour"),
              shownColour(theme, "background.panel"),
              0.7,
            )
          : shown);
      const readable = readableAgainst(start, backgrounds);

      fixed = withColour(fixed, field, readable);
      fixes.push({ field, from: shown, to: readable });
    }
  }

  const text = shownColour(fixed, "text.colour");
  const primary = shownColour(fixed, "colours.primary");
  const ratio = contrastRatio(primary, text);

  if (ratio !== undefined && ratio < contrastWordsNeed) {
    const readable = readableAgainst(primary, [text]);

    fixed = withColour(fixed, "colours.primary", readable);
    fixes.push({ field: "colours.primary", from: primary, to: readable });
  }

  const border = colourOf(fixed, "border.colour");

  if (moves === "every colour" && border !== undefined) {
    const lowest = Math.min(
      ...backgrounds.map((behind) => contrastRatio(border, behind) ?? 0),
    );

    if (lowest < 3) {
      fixed = withColour(fixed, "border.colour", text);
      fixes.push({ field: "border.colour", from: border, to: text });
    }
  }

  return { theme: fixed, fixes };
}

export function everyWordReads(theme: Theme): boolean {
  return fixColoursForSite(theme, "every colour").fixes.length === 0;
}

const poles = ["#000000", "#ffffff"] as const;

function poleReadableOn(behind: string[]): string | undefined {
  return poles.find((pole) =>
    behind.every(
      (colour) => (contrastRatio(pole, colour) ?? 0) >= contrastWordsNeed,
    ),
  );
}

export function plainReadableTheme(theme: Theme): Theme {
  const page = shownColour(theme, "background.page");
  const askedPanel = shownColour(theme, "background.panel");
  const keepsPanel = poleReadableOn([page, askedPanel]) !== undefined;
  const panel = keepsPanel ? askedPanel : page;
  const text = readableAgainst(shownColour(theme, "text.colour"), [
    page,
    panel,
  ]);

  return {
    ...(theme.border?.radius === undefined
      ? {}
      : { border: { radius: theme.border.radius } }),
    ...(theme.motion === undefined ? {} : { motion: theme.motion }),
    text: {
      ...(theme.text?.fontFamily === undefined
        ? {}
        : { fontFamily: theme.text.fontFamily }),
      colour: text,
    },
    background: { page, panel },
    colours: {
      primary: readableAgainst(shownColour(theme, "colours.primary"), [text]),
    },
  };
}
