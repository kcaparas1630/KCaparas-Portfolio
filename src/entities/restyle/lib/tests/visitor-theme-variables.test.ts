import { visitorThemeVariables } from "../visitor-theme-variables";

const slowTheme = {
  text: { colour: "#1a1a2e" },
  motion: "reduced" as const,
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
});
