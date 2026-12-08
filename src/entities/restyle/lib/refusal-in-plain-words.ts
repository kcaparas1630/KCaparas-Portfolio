import type { ThemeRefusal } from "bottega-ui/tokens";
import { noLookRefusal } from "../model/restyle";

export interface RefusalInPlainWords {
  problem: string;
  suggestion: string;
  detail: string;
}

type PlainWords = Omit<RefusalInPlainWords, "detail">;

const navigationPair: Partial<Record<string, PlainWords>> = {
  "colours.primary": {
    problem:
      "The navigation and buttons would be hard to read: the highlight colour is too close to the text colour.",
    suggestion: "Ask for a highlight colour that stands out from the text.",
  },
  "text.colour": {
    problem:
      "The navigation and buttons would be hard to read: the text colour is too close to the highlight colour.",
    suggestion: "Ask for a highlight colour that suits the new text colour.",
  },
};

const faintWords: Partial<Record<string, PlainWords>> = {
  "text.colour": {
    problem: "The main text would be hard to read on the background.",
    suggestion:
      "Ask for dark text on a light background, or light text on a dark one.",
  },
  "text.mutedColour": {
    problem: "Grey notes would be hard to read on the panels.",
    suggestion: "Ask for notes with more contrast, or leave their colour out.",
  },
  "border.colour": {
    problem: "Words on the borders would be hard to read.",
    suggestion: "Ask for a border colour closer to the text colour.",
  },
  "colours.primary": {
    problem: "Button labels would be hard to read on the highlight colour.",
    suggestion: "Ask for a brighter or a deeper highlight colour.",
  },
  "colours.error": {
    problem: "Red links and error messages would be hard to read.",
    suggestion: "Ask for a stronger accent colour, or leave it out.",
  },
};

const faintAnywhere: PlainWords = {
  problem: "Some words would be hard to read.",
  suggestion: "Ask for more difference between the light and dark colours.",
};

const unloadedFont: PlainWords = {
  problem: "Claude picked a typeface this site doesn't load.",
  suggestion:
    "Name Barlow, Barlow Condensed or Martian Mono, or leave the typeface out.",
};

const noLook: PlainWords = {
  problem: "Your prompt didn't describe a look.",
  suggestion:
    'Describe a mood, a place or some colours, such as "a seaside ice-cream stand".',
};

const claudesMistake: PlainWords = {
  problem: "Claude sent a value this site can't use.",
  suggestion: "Try again. This was Claude's mistake, not your prompt.",
};

function plainWordsFor({ field, reason }: ThemeRefusal): PlainWords {
  if (field === noLookRefusal.field && reason === noLookRefusal.reason) {
    return noLook;
  }

  if (reason.includes("this site's navigation")) {
    return navigationPair[field] ?? faintAnywhere;
  }

  if (reason.includes(" reads at ")) return faintWords[field] ?? faintAnywhere;

  if (reason.includes("font families")) return unloadedFont;

  return claudesMistake;
}

export function refusalInPlainWords(
  refusal: ThemeRefusal,
): RefusalInPlainWords {
  const { field, reason } = refusal;

  return {
    ...plainWordsFor(refusal),
    detail:
      field === "" || reason.startsWith(`${field} `)
        ? reason
        : `${field} ${reason}`,
  };
}

export function suggestionsFor(refusals: ThemeRefusal[]): string[] {
  return [
    ...new Set(refusals.map((refusal) => plainWordsFor(refusal).suggestion)),
  ];
}
