import { splitFixesBySize } from "../fix-size";

describe("telling slight fixes from noticeable ones", () => {
  it("calls a fix slight when nobody could tell the two colours apart", () => {
    expect(
      splitFixesBySize([
        { field: "colours.error", from: "#ff6b6b", to: "#ff6e6e" },
      ]),
    ).toEqual({
      noticeable: [],
      slight: [{ field: "colours.error", from: "#ff6b6b", to: "#ff6e6e" }],
    });
  });

  it("calls a fix noticeable when it moves a colour far enough to see", () => {
    expect(
      splitFixesBySize([
        { field: "text.mutedColour", from: "#aaaaaa", to: "#696969" },
      ]),
    ).toEqual({
      noticeable: [
        { field: "text.mutedColour", from: "#aaaaaa", to: "#696969" },
      ],
      slight: [],
    });
  });

  it("keeps a fix from the default noticeable, since the colour was not Claude's", () => {
    expect(
      splitFixesBySize([
        { field: "border.colour", from: "the default", to: "#13261f" },
      ]).noticeable,
    ).toHaveLength(1);
  });
});
