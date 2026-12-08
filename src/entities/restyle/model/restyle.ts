import type {
  Theme,
  ThemeFix,
  ThemeRefusal,
  ThemeVariables,
} from "bottega-ui/tokens";

export const restyleLimit = {
  perVisitorPerDay: 3,
  siteWidePerDay: 200,
  promptLength: 200,
} as const;

export const themeFontFamilies = {
  Barlow: '"Barlow", system-ui, sans-serif',
  "Barlow Condensed": '"Barlow Condensed", "Arial Narrow", sans-serif',
  "Martian Mono": '"Martian Mono", ui-monospace, monospace',
} as const;

export const kentColours = {
  "--color-sign-ink": "#13261f",
  "--color-stone-ground": "#e6ece8",
  "--color-panel-white": "#fdfdfb",
  "--color-line-yellow": "#f5c400",
} as const;

export const noLookRefusal = {
  field: "prompt",
  reason: "the prompt described no look",
} as const satisfies ThemeRefusal;

export const restyleOutcomes = [
  "passed",
  "fixed",
  "refused",
  "model error",
] as const;

export type RestyleOutcome = (typeof restyleOutcomes)[number];

export const restyleOutcomeNames: Record<RestyleOutcome, string> = {
  passed: "Passed",
  fixed: "Fixed for contrast",
  refused: "Refused",
  "model error": "Model error",
};

export type ThemeVariableValues = Extract<
  ThemeVariables,
  { accepted: true }
>["variables"];

export interface ChangeFromTheAsk {
  field: string;
  asked: string;
  shown: string;
}

export type ThemeAnswer =
  | { kind: "passed"; theme: Theme; variables: ThemeVariableValues }
  | {
      kind: "fixed";
      theme: Theme;
      variables: ThemeVariableValues;
      fixes: ThemeFix[];
      changesFromTheAsk?: ChangeFromTheAsk[];
    }
  | { kind: "refused"; refusals: ThemeRefusal[] }
  | { kind: "model error" };

export type RestyleLimitHit = "visitor" | "site";

export interface LimitedAnswer {
  kind: "limited";
  limitHit: RestyleLimitHit;
  retryAt: string;
}

export type RestyleAnswer =
  | (Exclude<ThemeAnswer, { kind: "refused" }> & { restylesLeft: number })
  | (Extract<ThemeAnswer, { kind: "refused" }> & {
      restylesLeft: number;
      restyleGivenBack: boolean;
    })
  | { kind: "prompt empty" }
  | { kind: "prompt too long"; promptLength: number }
  | LimitedAnswer
  | { kind: "unavailable" };

export type RestyleAllowance =
  | { kind: "open"; restylesLeft: number }
  | LimitedAnswer
  | { kind: "unavailable" };

export type AppliedThemeAnswer = Extract<
  ThemeAnswer,
  { kind: "passed" | "fixed" }
>;

export type AppliedRestyleAnswer = Extract<
  RestyleAnswer,
  { kind: "passed" | "fixed" }
>;

export interface RefusalCount {
  field: string;
  reason: string;
  count: number;
}

export interface RestyleEvaluation {
  counts: Record<RestyleOutcome, number>;
  refusals: RefusalCount[];
}
