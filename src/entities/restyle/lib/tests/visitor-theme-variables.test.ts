import { visitorThemeVariables } from "../visitor-theme-variables";

const slowTheme = {
  text: { colour: "#1a1a2e" },
  motion: "reduced" as const,
};

const nightTheme = {
  text: { colour: "#f2efe6", mutedColour: "#b9b4a6" },
  background: { page: "#0f1512", panel: "#18201c" },
  colours: { error: "#ff8a70" },
};

describe("the variables a theme sets for a visitor", () => {
  it("slows motion when the theme asks and the visitor has no setting", () => {
    expect(
      visitorThemeVariables(slowTheme, { prefersReducedMotion: false }),
    ).toMatchObject({
      "--color-sign-ink": "#1a1a2e",
      "--motion-quick": "200ms",
    });
  });

  it("leaves motion to the visitor's own reduced-motion setting", () => {
    const variables = visitorThemeVariables(slowTheme, {
      prefersReducedMotion: true,
    });

    expect(variables).toMatchObject({ "--color-sign-ink": "#1a1a2e" });
    expect(variables).not.toHaveProperty("--motion-quick");
  });

  it("draws the page's grid lines from the theme's panel and text colours", () => {
    expect(
      visitorThemeVariables(nightTheme, { prefersReducedMotion: false }),
    ).toMatchObject({
      "--color-line": "color-mix(in srgb, #18201c 84%, #f2efe6)",
    });
  });

  it("darkens the edge around the workbook from the theme's darker colour", () => {
    expect(
      visitorThemeVariables(nightTheme, { prefersReducedMotion: false }),
    ).toMatchObject({
      "--color-gutter": "color-mix(in srgb, #0f1512 88%, #f2efe6)",
    });
  });

  it("keeps Kent's grid lines and edge when a theme sets no colours they come from", () => {
    const variables = visitorThemeVariables(
      { text: { fontFamily: "Martian Mono" } },
      { prefersReducedMotion: false },
    );

    expect(variables).not.toHaveProperty("--color-line");
    expect(variables).not.toHaveProperty("--color-gutter");
  });
});
