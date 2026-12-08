import { lowestContrast, pairsInTheComponents } from "../lowest-contrast";

const kentsTokens = {
  "--color-sign-ink": "#13261f",
  "--color-timetable-grey": "#4f5d57",
  "--color-stone-ground": "#e6ece8",
  "--color-panel-white": "#fdfdfb",
  "--color-line-yellow": "#f5c400",
  "--color-signal-red": "#b5341f",
} as const;

describe("the lowest contrast on the page", () => {
  it("names the pair of words and background that reads worst in Kent's design", () => {
    const lowest = lowestContrast(kentsTokens);

    expect(lowest?.pair).toBe("red links on panels");
    expect(lowest?.ratio).toBeCloseTo(5.93, 2);
  });

  it("finds the navigation when a theme's primary colour sits close to its text colour", () => {
    const lowest = lowestContrast({
      ...kentsTokens,
      "--color-line-yellow": "#2a3a33",
    });

    expect(lowest?.pair).toBe("the navigation and buttons");
    expect(lowest?.ratio).toBeCloseTo(1.32, 2);
  });

  it("has no lowest pair until the page's colours can be read", () => {
    expect(lowestContrast({})).toBeUndefined();
  });

  it("measures only the pairs the bottega-ui demo shows when asked about its components", () => {
    const lowest = lowestContrast(
      { ...kentsTokens, "--color-line-yellow": "#2a3a33" },
      pairsInTheComponents,
    );

    expect(lowest?.pair).toBe("help text on the form panel");
  });
});
