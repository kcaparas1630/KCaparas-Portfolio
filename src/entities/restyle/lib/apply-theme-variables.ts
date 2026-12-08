import type { ThemeVariableValues } from "../model/restyle";

export function applyThemeVariables(
  element: HTMLElement,
  variables: ThemeVariableValues,
): () => void {
  const names = Object.keys(variables);

  for (const [name, value] of Object.entries(variables)) {
    element.style.setProperty(name, value);
  }

  return () => {
    for (const name of names) element.style.removeProperty(name);
  };
}
