import { decideRestyleLimit } from "../restyle-limit";

const now = new Date("2026-12-08T17:45:12Z");

describe("the restyle limit", () => {
  it("refuses a visitor's fourth restyle of the day until the next UTC midnight", () => {
    expect(
      decideRestyleLimit({
        visitorRestylesToday: 3,
        siteRestylesToday: 3,
        now,
      }),
    ).toEqual({ kind: "limited", retryAt: "2026-12-09T00:00:00.000Z" });
  });

  it("allows a visitor's third restyle of the day", () => {
    expect(
      decideRestyleLimit({
        visitorRestylesToday: 2,
        siteRestylesToday: 2,
        now,
      }),
    ).toEqual({ kind: "allowed" });
  });

  it("refuses every visitor once the site has had 200 restyles today", () => {
    expect(
      decideRestyleLimit({
        visitorRestylesToday: 0,
        siteRestylesToday: 200,
        now,
      }),
    ).toEqual({ kind: "limited", retryAt: "2026-12-09T00:00:00.000Z" });
  });
});
