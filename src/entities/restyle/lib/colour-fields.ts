import type { Theme } from "bottega-ui/tokens";
import { kentColours } from "../model/restyle";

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

const fieldAccess: Record<
  ColourField,
  {
    read: (theme: Theme) => string | undefined;
    write: (theme: Theme, colour: string) => Theme;
  }
> = {
  "text.colour": {
    read: (theme) => theme.text?.colour,
    write: (theme, colour) => ({ ...theme, text: { ...theme.text, colour } }),
  },
  "text.mutedColour": {
    read: (theme) => theme.text?.mutedColour,
    write: (theme, mutedColour) => ({
      ...theme,
      text: { ...theme.text, mutedColour },
    }),
  },
  "background.page": {
    read: (theme) => theme.background?.page,
    write: (theme, page) => ({
      ...theme,
      background: { ...theme.background, page },
    }),
  },
  "background.panel": {
    read: (theme) => theme.background?.panel,
    write: (theme, panel) => ({
      ...theme,
      background: { ...theme.background, panel },
    }),
  },
  "border.colour": {
    read: (theme) => theme.border?.colour,
    write: (theme, colour) => ({
      ...theme,
      border: { ...theme.border, colour },
    }),
  },
  "colours.primary": {
    read: (theme) => theme.colours?.primary,
    write: (theme, primary) => ({
      ...theme,
      colours: { ...theme.colours, primary },
    }),
  },
  "colours.error": {
    read: (theme) => theme.colours?.error,
    write: (theme, error) => ({
      ...theme,
      colours: { ...theme.colours, error },
    }),
  },
};

export function colourOf(theme: Theme, field: ColourField): string | undefined {
  return fieldAccess[field].read(theme);
}

export function withColour(
  theme: Theme,
  field: ColourField,
  colour: string,
): Theme {
  return fieldAccess[field].write(theme, colour);
}

const siteDefaults: Record<ColourField, string | undefined> = {
  "text.colour": kentColours["--color-sign-ink"],
  "text.mutedColour": "#4f5d57",
  "background.page": kentColours["--color-stone-ground"],
  "background.panel": kentColours["--color-panel-white"],
  "border.colour": undefined,
  "colours.primary": kentColours["--color-line-yellow"],
  "colours.error": "#b5341f",
};

export function shownColour(theme: Theme, field: ColourField): string {
  return (
    colourOf(theme, field) ??
    siteDefaults[field] ??
    shownColour(theme, "text.colour")
  );
}
