import {
  restyleLimit,
  type RestyleAnswer,
} from "@/entities/restyle/model/restyle";

export interface RestylesToday {
  visitorRestylesToday: number;
  siteRestylesToday: number;
  now: Date;
}

export type RestyleLimitDecision =
  { kind: "allowed" } | Extract<RestyleAnswer, { kind: "limited" }>;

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
  if (
    visitorRestylesToday < restyleLimit.perVisitorPerDay &&
    siteRestylesToday < restyleLimit.siteWidePerDay
  ) {
    return { kind: "allowed" };
  }

  return { kind: "limited", retryAt: startOfUtcDay(now, 1).toISOString() };
}
