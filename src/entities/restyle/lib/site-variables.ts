import { kentColours, type ThemeVariableValues } from "../model/restyle";
import { luminanceOf } from "./contrast-ratio";

type KentColour = keyof typeof kentColours;

function colourIn(variables: ThemeVariableValues, name: KentColour): string {
  return variables[name] ?? kentColours[name];
}

function setsAny(variables: ThemeVariableValues, names: KentColour[]) {
  return names.some((name) => variables[name] !== undefined);
}

export function siteVariables(
  variables: ThemeVariableValues,
): ThemeVariableValues {
  const text = colourIn(variables, "--color-sign-ink");
  const page = colourIn(variables, "--color-stone-ground");
  const panel = colourIn(variables, "--color-panel-white");
  const [darker, lighter] =
    luminanceOf(text) <= luminanceOf(page) ? [text, page] : [page, text];

  return {
    ...(setsAny(variables, ["--color-sign-ink", "--color-panel-white"]) && {
      "--color-line": `color-mix(in srgb, ${panel} 84%, ${text})`,
    }),
    ...(setsAny(variables, ["--color-sign-ink", "--color-stone-ground"]) && {
      "--color-gutter": `color-mix(in srgb, ${darker} 88%, ${lighter})`,
    }),
  };
}
