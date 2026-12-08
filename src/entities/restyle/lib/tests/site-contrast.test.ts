import { contrastRatio } from "../contrast-ratio";
import { fixColoursForSite, siteContrastRefusals } from "../site-contrast";

describe("the site's own contrast check", () => {
  it("finds nothing to refuse in Kent's design", () => {
    expect(siteContrastRefusals({})).toEqual([]);
  });

  it("refuses a primary colour that reads under 4.5:1 against the site's text colour, since the navigation sets one on the other", () => {
    expect(siteContrastRefusals({ "--color-line-yellow": "#2a3a33" })).toEqual([
      {
        field: "colours.primary",
        reason:
          "colours.primary #2a3a33 reads at 1.32:1 against text.colour #13261f, and this site's navigation, page tabs and ink buttons need 4.5:1",
      },
    ]);
  });

  it("blames the text colour when a dark theme leaves the site's yellow in place", () => {
    expect(
      siteContrastRefusals({
        "--color-sign-ink": "#f2efe6",
        "--color-panel-white": "#18201c",
      }),
    ).toEqual([
      {
        field: "text.colour",
        reason:
          "text.colour #f2efe6 reads at 1.42:1 against colours.primary #f5c400, and this site's navigation, page tabs and ink buttons need 4.5:1",
      },
    ]);
  });

  it("accepts a dark theme whose primary colour stays readable against its text colour", () => {
    expect(
      siteContrastRefusals({
        "--color-sign-ink": "#f2efe6",
        "--color-line-yellow": "#3b2f8f",
      }),
    ).toEqual([]);
  });
});

describe("fixing a theme's colours for this site", () => {
  it("leaves Kent's design as it is", () => {
    expect(fixColoursForSite({}, "colours left out")).toEqual({
      theme: {},
      fixes: [],
    });
  });

  it("leaves a theme alone when its primary colour already reads against its text colour", () => {
    const theme = {
      text: { colour: "#f2efe6" },
      colours: { primary: "#3b2f8f" },
    };

    expect(fixColoursForSite(theme, "colours left out")).toEqual({
      theme,
      fixes: [],
    });
  });

  it("darkens a primary colour that matches a light text colour until the navigation reads at 4.5:1", () => {
    const { theme, fixes } = fixColoursForSite(
      {
        text: { colour: "#9dff3a" },
        background: { page: "#0b0f0a" },
        colours: { primary: "#9dff3a" },
      },
      "colours left out",
    );
    const primary = theme.colours?.primary ?? "";

    expect(contrastRatio(primary, "#9dff3a")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(primary, "#000000")).toBeGreaterThan(1);
    expect(theme.background).toEqual({ page: "#0b0f0a" });
    expect(fixes).toContainEqual({
      field: "colours.primary",
      from: "#9dff3a",
      to: primary,
    });
  });

  it("moves Kent's yellow when a light text colour leaves it unreadable in the navigation", () => {
    const { theme, fixes } = fixColoursForSite(
      { text: { colour: "#f2efe6" } },
      "colours left out",
    );
    const primary = theme.colours?.primary ?? "";

    expect(contrastRatio(primary, "#f2efe6")).toBeGreaterThanOrEqual(4.5);
    expect(fixes).toEqual([
      { field: "colours.primary", from: "#f5c400", to: primary },
    ]);
  });

  it("lightens a primary colour that sits too close to a dark text colour", () => {
    const { theme } = fixColoursForSite(
      { colours: { primary: "#2a3a33" } },
      "colours left out",
    );
    const primary = theme.colours?.primary ?? "";

    expect(contrastRatio(primary, "#13261f")).toBeGreaterThanOrEqual(4.5);
  });

  it("fills in muted words and the red accent a dark theme left out, so they read on both backgrounds", () => {
    const { theme, fixes } = fixColoursForSite(
      {
        text: { colour: "#f2efe6" },
        background: { page: "#0b0f0a", panel: "#141a16" },
        colours: { primary: "#3b2f8f" },
      },
      "colours left out",
    );
    const muted = theme.text?.mutedColour ?? "";
    const error = theme.colours?.error ?? "";

    for (const behind of ["#0b0f0a", "#141a16"]) {
      expect(contrastRatio(muted, behind)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(error, behind)).toBeGreaterThanOrEqual(4.5);
    }

    expect(fixes.map(({ field }) => field)).toEqual([
      "text.mutedColour",
      "colours.error",
    ]);
  });

  it("leaves muted words and the red accent alone when the model set them", () => {
    const theme = {
      text: { colour: "#f2efe6", mutedColour: "#c9c4b8" },
      background: { page: "#0b0f0a", panel: "#141a16" },
      colours: { primary: "#3b2f8f", error: "#ff8a7a" },
    };

    expect(fixColoursForSite(theme, "colours left out")).toEqual({
      theme,
      fixes: [],
    });
  });
});
