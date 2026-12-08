import { noLookRefusal } from "../../model/restyle";
import { refusalInPlainWords, suggestionsFor } from "../refusal-in-plain-words";

describe("a refusal in plain words", () => {
  it("says the navigation and buttons would be hard to read when the site's own pair fails on the primary colour", () => {
    expect(
      refusalInPlainWords({
        field: "colours.primary",
        reason:
          "colours.primary #2a3a33 reads at 1.32:1 against text.colour #13261f, and this site's navigation, page tabs and ink buttons need 4.5:1",
      }),
    ).toEqual({
      problem:
        "The navigation and buttons would be hard to read: the highlight colour is too close to the text colour.",
      suggestion: "Ask for a highlight colour that stands out from the text.",
      detail:
        "colours.primary #2a3a33 reads at 1.32:1 against text.colour #13261f, and this site's navigation, page tabs and ink buttons need 4.5:1",
    });
  });

  it("blames the text colour in plain words when a dark theme keeps the site's yellow", () => {
    expect(
      refusalInPlainWords({
        field: "text.colour",
        reason:
          "text.colour #f2efe6 reads at 1.42:1 against colours.primary #f5c400, and this site's navigation, page tabs and ink buttons need 4.5:1",
      }).problem,
    ).toBe(
      "The navigation and buttons would be hard to read: the text colour is too close to the highlight colour.",
    );
  });

  it("says the main text would be hard to read when bottega-ui refuses the text colour", () => {
    expect(
      refusalInPlainWords({
        field: "text.colour",
        reason:
          "text.colour #777777 reads at 1.20:1 on background.page #999999, and words need 4.5:1",
      }),
    ).toMatchObject({
      problem: "The main text would be hard to read on the background.",
      suggestion:
        "Ask for dark text on a light background, or light text on a dark one.",
    });
  });

  it("says red links would be hard to read when bottega-ui refuses the error colour", () => {
    expect(
      refusalInPlainWords({
        field: "colours.error",
        reason:
          "colours.error #b01e14 reads at 2.40:1 on background.panel #18201c, and words need 4.5:1",
      }).problem,
    ).toBe("Red links and error messages would be hard to read.");
  });

  it("names the fonts the site loads when Claude asks for another", () => {
    expect(
      refusalInPlainWords({
        field: "text.fontFamily",
        reason: "must be one of the font families the host offers",
      }),
    ).toMatchObject({
      problem: "Claude picked a typeface this site doesn't load.",
      suggestion:
        "Name Barlow, Barlow Condensed or Martian Mono, or leave the typeface out.",
    });
  });

  it("puts a malformed value on Claude, not on the visitor's prompt", () => {
    expect(
      refusalInPlainWords({
        field: "background.page",
        reason: "must be a colour written as #rrggbb",
      }),
    ).toEqual({
      problem: "Claude sent a value this site can't use.",
      suggestion: "Try again. This was Claude's mistake, not your prompt.",
      detail: "background.page must be a colour written as #rrggbb",
    });
  });

  it("gives each suggestion once when several refusals share it", () => {
    const reason = "must be a colour written as #rrggbb";

    expect(
      suggestionsFor([
        { field: "background.page", reason },
        { field: "background.panel", reason },
      ]),
    ).toEqual(["Try again. This was Claude's mistake, not your prompt."]);
  });

  it("tells the visitor their prompt described no look, and how to describe one", () => {
    expect(refusalInPlainWords(noLookRefusal)).toEqual({
      problem: "Your prompt didn't describe a look.",
      suggestion:
        'Describe a mood, a place or some colours, such as "a seaside ice-cream stand".',
      detail: "prompt the prompt described no look",
    });
  });
});
