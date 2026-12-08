import { siteContrastRefusals } from "../site-contrast";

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
