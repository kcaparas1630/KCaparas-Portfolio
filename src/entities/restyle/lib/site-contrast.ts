import type { Theme, ThemeFix, ThemeRefusal } from "bottega-ui/tokens";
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

const unsetDefaults = {
  muted: "#4f5d57",
  error: "#b5341f",
} as const;

export function fixColoursForSite(theme: Theme): {
  theme: Theme;
  fixes: ThemeFix[];
} {
  const text = theme.text?.colour ?? kentColours[siteColour.text.variable];
  const page = theme.background?.page ?? kentColours["--color-stone-ground"];
  const panel = theme.background?.panel ?? kentColours["--color-panel-white"];
  const backgrounds = [page, panel];
  const fixes: ThemeFix[] = [];
  let fixed = theme;

  const unreadable = (colour: string) =>
    backgrounds.some(
      (behind) => (contrastRatio(colour, behind) ?? 0) < contrastWordsNeed,
    );

  if (
    theme.text?.mutedColour === undefined &&
    unreadable(unsetDefaults.muted)
  ) {
    const muted = readableAgainst(mixed(text, panel, 0.7), backgrounds);

    fixed = { ...fixed, text: { ...fixed.text, mutedColour: muted } };
    fixes.push({
      field: "text.mutedColour",
      from: unsetDefaults.muted,
      to: muted,
    });
  }

  if (theme.colours?.error === undefined && unreadable(unsetDefaults.error)) {
    const error = readableAgainst(unsetDefaults.error, backgrounds);

    fixed = { ...fixed, colours: { ...fixed.colours, error } };
    fixes.push({
      field: "colours.error",
      from: unsetDefaults.error,
      to: error,
    });
  }

  const primary =
    theme.colours?.primary ?? kentColours[siteColour.primary.variable];
  const ratio = contrastRatio(primary, text);

  if (ratio !== undefined && ratio < contrastWordsNeed) {
    const readable = readableAgainst(primary, [text]);

    fixed = { ...fixed, colours: { ...fixed.colours, primary: readable } };
    fixes.push({
      field: siteColour.primary.field,
      from: primary,
      to: readable,
    });
  }

  return { theme: fixed, fixes };
}
