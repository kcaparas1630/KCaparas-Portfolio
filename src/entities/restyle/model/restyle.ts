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

export const restyleOutcomes = [
  "passed",
  "fixed",
  "refused",
  "model error",
] as const;

export type RestyleOutcome = (typeof restyleOutcomes)[number];

export type ThemeVariableValues = Extract<
  ThemeVariables,
  { accepted: true }
>["variables"];

export type RestyleAnswer =
  | { kind: "passed"; theme: Theme; variables: ThemeVariableValues }
  | {
      kind: "fixed";
      theme: Theme;
      variables: ThemeVariableValues;
      fixes: ThemeFix[];
    }
  | { kind: "refused"; refusals: ThemeRefusal[] }
  | { kind: "model error" }
  | { kind: "prompt empty" }
  | { kind: "prompt too long"; promptLength: number }
  | { kind: "limited"; retryAt: string }
  | { kind: "unavailable" };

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
