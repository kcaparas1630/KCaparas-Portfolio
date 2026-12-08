import { restyleOutcomes } from "@/entities/restyle/model/restyle";
import {
  allowanceFrom,
  countsTowardVisitor,
  decideRestyleLimit,
} from "../restyle-limit";

const now = new Date("2026-12-08T17:45:12Z");
const nextUtcMidnight = "2026-12-09T00:00:00.000Z";

describe("the restyle limit", () => {
  it("counts a passed, fixed or model-error restyle toward the visitor's three, but never a refused one", () => {
    expect(restyleOutcomes.filter(countsTowardVisitor)).toEqual([
      "passed",
      "fixed",
      "model error",
    ]);
  });

  it("refuses a visitor's fourth restyle of the day until the next UTC midnight, naming the visitor's limit", () => {
    expect(
      decideRestyleLimit({
        visitorRestylesToday: 3,
        siteRestylesToday: 3,
        now,
      }),
    ).toEqual({
      kind: "limited",
      limitHit: "visitor",
      retryAt: nextUtcMidnight,
    });
  });

  it("allows a visitor's third restyle of the day, with one restyle left before it", () => {
    expect(
      decideRestyleLimit({
        visitorRestylesToday: 2,
        siteRestylesToday: 2,
        now,
      }),
    ).toEqual({ kind: "allowed", restylesLeft: 1 });
  });

  it("refuses every visitor once the site has had 200 restyles today, naming the site's limit", () => {
    expect(
      decideRestyleLimit({
        visitorRestylesToday: 0,
        siteRestylesToday: 200,
        now,
      }),
    ).toEqual({ kind: "limited", limitHit: "site", retryAt: nextUtcMidnight });
  });

  it("counts a visitor's restyles left by the site's limit when fewer remain there", () => {
    expect(
      decideRestyleLimit({
        visitorRestylesToday: 0,
        siteRestylesToday: 199,
        now,
      }),
    ).toEqual({ kind: "allowed", restylesLeft: 1 });
  });

  it("names the visitor's limit when the visitor and the site have both used theirs", () => {
    expect(
      decideRestyleLimit({
        visitorRestylesToday: 3,
        siteRestylesToday: 200,
        now,
      }),
    ).toEqual({
      kind: "limited",
      limitHit: "visitor",
      retryAt: nextUtcMidnight,
    });
  });
});

describe("a visitor's restyle allowance", () => {
  it("opens the prompt with the restyles the visitor has left today", () => {
    expect(allowanceFrom({ kind: "allowed", restylesLeft: 2 })).toEqual({
      kind: "open",
      restylesLeft: 2,
    });
  });

  it("keeps the prompt closed until the limit opens again", () => {
    const limited = {
      kind: "limited",
      limitHit: "site",
      retryAt: nextUtcMidnight,
    } as const;

    expect(allowanceFrom(limited)).toEqual(limited);
  });
});
