import { appliedTheme } from "../applied-theme";
import { visitorThemeVariables } from "../visitor-theme-variables";

describe("the theme a restyle applies", () => {
  it("is the model's theme when the restyle passed", () => {
    const theme = { text: { fontFamily: "Martian Mono" } };

    expect(
      appliedTheme({
        kind: "passed",
        theme,
        variables: {
          "--font-house": '"Martian Mono", ui-monospace, monospace',
        },
      }),
    ).toEqual(theme);
  });

  it("carries each fix's colour in place of the model's when the restyle was fixed", () => {
    expect(
      appliedTheme({
        kind: "fixed",
        theme: {
          text: { mutedColour: "#777777", fontFamily: "Martian Mono" },
          border: { radius: 8 },
        },
        variables: {},
        fixes: [{ field: "text.mutedColour", from: "#777777", to: "#696969" }],
      }),
    ).toEqual({
      text: { mutedColour: "#696969", fontFamily: "Martian Mono" },
      border: { radius: 8 },
    });
  });

  it("carries a fix to a colour the model left at Kent's design", () => {
    expect(
      appliedTheme({
        kind: "fixed",
        theme: { background: { page: "#d0d0c8" } },
        variables: {},
        fixes: [{ field: "colours.error", from: "#b01e14", to: "#ac1d14" }],
      }),
    ).toEqual({
      background: { page: "#d0d0c8" },
      colours: { error: "#ac1d14" },
    });
  });

  it("sets, from a shared address, the same variables the visitor saw when it was fixed", () => {
    const theme = appliedTheme({
      kind: "fixed",
      theme: { text: { mutedColour: "#777777" } },
      variables: { "--color-timetable-grey": "#696969" },
      fixes: [{ field: "text.mutedColour", from: "#777777", to: "#696969" }],
    });

    expect(
      visitorThemeVariables(theme, { prefersReducedMotion: false }),
    ).toEqual({ "--color-timetable-grey": "#696969" });
  });
});
