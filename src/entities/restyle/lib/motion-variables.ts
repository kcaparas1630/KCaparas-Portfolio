import { themeVariables } from "bottega-ui/tokens";
import type { ThemeVariableValues } from "../model/restyle";

const reducedMotion = themeVariables({ motion: "reduced" });
const motionVariableNames = new Set(
  reducedMotion.accepted ? Object.keys(reducedMotion.variables) : [],
);

export function removeMotionVariables(
  variables: ThemeVariableValues,
): ThemeVariableValues {
  return Object.fromEntries(
    Object.entries(variables).filter(
      ([name]) => !motionVariableNames.has(name),
    ),
  );
}
