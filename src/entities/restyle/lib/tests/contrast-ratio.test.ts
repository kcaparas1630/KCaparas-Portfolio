import { contrastRatio } from "../contrast-ratio";

describe("the contrast ratio between text and page", () => {
  it("is 21 to 1 for black text on a white page", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 5);
  });

  it("gives 4.48 to 1 for mid grey text on a white page, just short of 4.5", () => {
    expect(contrastRatio("#777777", "#FFFFFF")).toBeCloseTo(4.48, 2);
  });

  it("is the same whichever colour is the text", () => {
    expect(contrastRatio("#ffffff", "#777777")).toBeCloseTo(4.48, 2);
  });

  it("has no ratio when a colour is not written as #rrggbb", () => {
    expect(contrastRatio("rgb(0, 0, 0)", "#ffffff")).toBeUndefined();
  });
});
