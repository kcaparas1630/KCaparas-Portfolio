import { decodeTheme, encodeTheme, themeHref } from "../theme-in-url";

describe("the address of a page with a theme", () => {
  it("puts the theme in the page's address and keeps its anchor", () => {
    const href = themeHref("https://kent.example/?theme=old#ai", {
      text: { colour: "#1a1a2e" },
    });

    expect(href).toBe("/?theme=eyJ0ZXh0Ijp7ImNvbG91ciI6IiMxYTFhMmUifX0#ai");
  });

  it("takes the theme out of the address to go back to Kent's design", () => {
    expect(
      themeHref(
        "https://kent.example/projects/bottega-ui?theme=abc",
        undefined,
      ),
    ).toBe("/projects/bottega-ui");
  });
});

describe("a theme in the URL", () => {
  it("reads back the theme it was written from", () => {
    const theme = {
      text: { colour: "#1a1a2e", fontFamily: "Martian Mono" },
      background: { page: "#fdf6e3", panel: "#ffffff" },
      border: { radius: 8 },
      colours: { primary: "#e76f51" },
      motion: "reduced" as const,
    };

    expect(decodeTheme(encodeTheme(theme))).toEqual(theme);
  });

  it("gives no theme for a value that is not base64url", () => {
    expect(decodeTheme("not a theme!")).toBeUndefined();
  });

  it("gives no theme for a value cut short", () => {
    const cut = encodeTheme({ text: { colour: "#1a1a2e" } }).slice(0, 13);

    expect(decodeTheme(cut)).toBeUndefined();
  });

  it("gives no theme for a value whose bytes are not text", () => {
    expect(decodeTheme("_-_-")).toBeUndefined();
  });

  it("gives no theme for a value edited to hold something that is not a theme", () => {
    const tampered = btoa('{"text":{"colour":"url(evil)"}}').replace(/=+$/, "");

    expect(decodeTheme(tampered)).toBeUndefined();
  });

  it("gives no theme for a link whose colours break a pair this site uses, so a hand-made link cannot dim the navigation", () => {
    expect(
      decodeTheme(encodeTheme({ colours: { primary: "#2a3a33" } })),
    ).toBeUndefined();
  });

  it("gives no theme for a value longer than any theme needs", () => {
    const padded = btoa(
      `{"text":{"colour":"#1a1a2e"}${" ".repeat(3000)}}`,
    ).replace(/=+$/, "");

    expect(decodeTheme(padded)).toBeUndefined();
  });
});
