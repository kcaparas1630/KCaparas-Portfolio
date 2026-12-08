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

const bottegaBackgrounds = ["#ecece6", "#ffffff"] as const;

type WordField = "text.colour" | "text.mutedColour" | "colours.error";

function wordColour(theme: Theme, field: WordField): string | undefined {
  if (field === "text.colour") return theme.text?.colour;
  if (field === "text.mutedColour") return theme.text?.mutedColour;

  return theme.colours?.error;
}

function withWordColour(theme: Theme, field: WordField, colour: string): Theme {
  if (field === "text.colour") {
    return { ...theme, text: { ...theme.text, colour } };
  }

  if (field === "text.mutedColour") {
    return { ...theme, text: { ...theme.text, mutedColour: colour } };
  }

  return { ...theme, colours: { ...theme.colours, error: colour } };
}

function backgroundsOf(theme: Theme): string[] {
  const page = theme.background?.page;
  const panel = theme.background?.panel;

  return [
    page ?? kentColours["--color-stone-ground"],
    panel ?? kentColours["--color-panel-white"],
    ...(page === undefined ? [bottegaBackgrounds[0]] : []),
    ...(panel === undefined ? [bottegaBackgrounds[1]] : []),
  ];
}

export function fixColoursForSite(
  theme: Theme,
  { everyColour }: { everyColour: boolean } = { everyColour: false },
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

  const words: { field: WordField; fallback: () => string }[] = [
    { field: "text.colour", fallback: () => kentColours["--color-sign-ink"] },
    {
      field: "text.mutedColour",
      fallback: () =>
        mixed(
          fixed.text?.colour ?? kentColours["--color-sign-ink"],
          theme.background?.panel ?? kentColours["--color-panel-white"],
          0.7,
        ),
    },
    { field: "colours.error", fallback: () => unsetDefaults.error },
  ];

  for (const { field, fallback } of words) {
    const set = wordColour(theme, field);
    const shown =
      set ??
      (field === "text.mutedColour"
        ? unsetDefaults.muted
        : field === "colours.error"
          ? unsetDefaults.error
          : kentColours["--color-sign-ink"]);
    const mayMove = set === undefined || everyColour;

    if (mayMove && unreadable(shown)) {
      const readable = readableAgainst(set ?? fallback(), backgrounds);

      fixed = withWordColour(fixed, field, readable);
      fixes.push({ field, from: shown, to: readable });
    }
  }

  const text = fixed.text?.colour ?? kentColours[siteColour.text.variable];
  const primary =
    fixed.colours?.primary ?? kentColours[siteColour.primary.variable];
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

  if (everyColour && fixed.border?.colour !== undefined) {
    const border = fixed.border.colour;
    const lowest = Math.min(
      ...backgrounds.map((behind) => contrastRatio(border, behind) ?? 0),
    );

    if (lowest < 3) {
      fixed = { ...fixed, border: { ...fixed.border, colour: text } };
      fixes.push({ field: "border.colour", from: border, to: text });
    }
  }

  return { theme: fixed, fixes };
}

export const colourFields = [
  "text.colour",
  "text.mutedColour",
  "background.page",
  "background.panel",
  "border.colour",
  "colours.primary",
  "colours.error",
] as const;

export type ColourField = (typeof colourFields)[number];

export function isColourField(field: string): field is ColourField {
  return colourFields.some((name) => name === field);
}

export function colourField(
  theme: Theme,
  field: ColourField,
): string | undefined {
  switch (field) {
    case "background.page": {
      return theme.background?.page;
    }

    case "background.panel": {
      return theme.background?.panel;
    }

    case "border.colour": {
      return theme.border?.colour;
    }

    case "colours.primary": {
      return theme.colours?.primary;
    }

    default: {
      return wordColour(theme, field);
    }
  }
}

export function changesFrom(asked: Theme, applied: Theme): ThemeFix[] {
  return colourFields.flatMap((field) => {
    const to = colourField(applied, field);
    const from = colourField(asked, field);

    if (to === undefined || to === from) return [];

    return [{ field, from: from ?? "the default", to }];
  });
}

export function withColourField(
  theme: Theme,
  field: ColourField,
  colour: string,
): Theme {
  switch (field) {
    case "background.page": {
      return { ...theme, background: { ...theme.background, page: colour } };
    }

    case "background.panel": {
      return { ...theme, background: { ...theme.background, panel: colour } };
    }

    case "border.colour": {
      return { ...theme, border: { ...theme.border, colour } };
    }

    case "colours.primary": {
      return { ...theme, colours: { ...theme.colours, primary: colour } };
    }

    default: {
      return withWordColour(theme, field, colour);
    }
  }
}

export function everyWordReads(theme: Theme): boolean {
  return fixColoursForSite(theme, { everyColour: true }).fixes.length === 0;
}

export function shownColour(theme: Theme, field: ColourField): string {
  const set = colourField(theme, field);

  if (set !== undefined) return set;

  const text = theme.text?.colour ?? kentColours["--color-sign-ink"];
  const defaults: Record<ColourField, string> = {
    "text.colour": text,
    "text.mutedColour": unsetDefaults.muted,
    "background.page": kentColours["--color-stone-ground"],
    "background.panel": kentColours["--color-panel-white"],
    "border.colour": text,
    "colours.primary": kentColours["--color-line-yellow"],
    "colours.error": unsetDefaults.error,
  };

  return defaults[field];
}
