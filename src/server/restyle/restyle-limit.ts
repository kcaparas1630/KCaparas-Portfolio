import {
  restyleLimit,
  type LimitedAnswer,
  type RestyleAllowance,
  type RestyleOutcome,
} from "@/entities/restyle/model/restyle";

export interface RestylesToday {
  visitorRestylesToday: number;
  siteRestylesToday: number;
  now: Date;
}

export type RestyleLimitDecision =
  { kind: "allowed"; restylesLeft: number } | LimitedAnswer;

export function countsTowardVisitor(outcome: RestyleOutcome): boolean {
  return outcome !== "refused";
}

export function startOfUtcDay(now: Date, daysAhead = 0): Date {
  return new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate() + daysAhead,
    ),
  );
}

export function decideRestyleLimit({
  visitorRestylesToday,
  siteRestylesToday,
  now,
}: RestylesToday): RestyleLimitDecision {
  const visitorLeft = restyleLimit.perVisitorPerDay - visitorRestylesToday;
  const siteLeft = restyleLimit.siteWidePerDay - siteRestylesToday;

  if (visitorLeft > 0 && siteLeft > 0) {
    return { kind: "allowed", restylesLeft: Math.min(visitorLeft, siteLeft) };
  }

  return {
    kind: "limited",
    limitHit: visitorLeft > 0 ? "site" : "visitor",
    retryAt: startOfUtcDay(now, 1).toISOString(),
  };
}

export function allowanceFrom(
  decision: RestyleLimitDecision,
): RestyleAllowance {
  return decision.kind === "allowed"
    ? { kind: "open", restylesLeft: decision.restylesLeft }
    : decision;
}
