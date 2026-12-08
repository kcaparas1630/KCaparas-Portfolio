import { themeVariables, type Theme } from "bottega-ui/tokens";
import { themeFontFamilies } from "../model/restyle";
import { siteContrastRefusals } from "./site-contrast";

export const themeParameter = "theme";

const longestThemeInUrl = 1024;
const base64url = /^[\w-]+$/;

function isSiteTheme(value: unknown): value is Theme {
  const checked = themeVariables(value, { fontFamilies: themeFontFamilies });

  return (
    checked.accepted && siteContrastRefusals(checked.variables).length === 0
  );
}

export function encodeTheme(theme: Theme): string {
  const bytes = new TextEncoder().encode(JSON.stringify(theme));
  const binary = Array.from(bytes, (byte) => String.fromCodePoint(byte)).join(
    "",
  );

  return btoa(binary)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "");
}

export function themeHref(currentHref: string, theme: Theme | undefined) {
  const url = new URL(currentHref);

  if (theme === undefined) {
    url.searchParams.delete(themeParameter);
  } else {
    url.searchParams.set(themeParameter, encodeTheme(theme));
  }

  return `${url.pathname}${url.search}${url.hash}`;
}

function readJson(value: string): unknown {
  try {
    const binary = atob(value.replaceAll("-", "+").replaceAll("_", "/"));
    const bytes = Uint8Array.from(binary, (character) =>
      character.charCodeAt(0),
    );

    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    return undefined;
  }
}

export function decodeTheme(value: string): Theme | undefined {
  if (value.length > longestThemeInUrl || !base64url.test(value)) {
    return undefined;
  }

  const read = readJson(value);

  return isSiteTheme(read) ? read : undefined;
}
