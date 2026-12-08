import { textTone } from "../text-tone";

describe("a theme's text tone", () => {
  it("calls Kent's dark ink dark", () => {
    expect(textTone({})).toBe("dark");
  });

  it("calls a cream text colour on a night theme light", () => {
    expect(
      textTone({
        text: { colour: "#ece6d6" },
        background: { page: "#0e1822" },
      }),
    ).toBe("light");
  });

  it("calls a lime text colour light, since it reads better on black than on white", () => {
    expect(textTone({ text: { colour: "#a3e635" } })).toBe("light");
  });
});
