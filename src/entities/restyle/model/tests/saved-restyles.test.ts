import { themeVariables } from "bottega-ui/tokens";
import { fixColoursForSite } from "../../lib/site-contrast";
import { themeFontFamilies } from "../restyle";
import { savedRestyles } from "../saved-restyles";

describe("saved restyles", () => {
  it("offers three looks, each with a name", () => {
    expect(savedRestyles.map(({ name }) => name)).toHaveLength(3);
  });

  it("only offers looks bottega-ui accepts with nothing to fix", () => {
    for (const { theme } of savedRestyles) {
      expect(
        themeVariables(theme, { fontFamilies: themeFontFamilies }),
      ).toMatchObject({ accepted: true, fixes: [] });
    }
  });

  it("only offers looks where every word on this site reads at 4.5:1, with nothing for the site to move", () => {
    for (const { theme } of savedRestyles) {
      expect(fixColoursForSite(theme, "every colour").fixes).toEqual([]);
    }
  });
});
