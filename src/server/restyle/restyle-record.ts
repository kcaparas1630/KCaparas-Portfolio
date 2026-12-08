import "server-only";
import { and, count, desc, eq, gte, inArray, sql } from "drizzle-orm";
import { database } from "@/server/database";
import { restyle, restyleRefusal } from "@/server/database/schema";
import { restyleOutcomes } from "@/entities/restyle/model/restyle";
import {
  countsTowardVisitor,
  decideRestyleLimit,
  startOfUtcDay,
  type RestyleLimitDecision,
} from "./restyle-limit";
import type { RestyleReservation } from "./restyle-step";
import type { ModelAnswer } from "./theme-model";
import type { OutcomeCount, RefusalReasonCount } from "./restyle-evaluation";

const restyleLimitLock = 7_301_964;

type ReservedOrLimited = Exclude<RestyleReservation, { kind: "not stored" }>;

async function restylesToday(
  reader: Pick<typeof database, "select">,
  visitor: string,
  now: Date,
): Promise<RestyleLimitDecision> {
  const [counts] = await reader
    .select({
      siteRestylesToday: count(),
      visitorRestylesToday: sql<number>`count(*) filter (where ${and(
        eq(restyle.visitor, visitor),
        inArray(restyle.outcome, restyleOutcomes.filter(countsTowardVisitor)),
      )})`.mapWith(Number),
    })
    .from(restyle)
    .where(gte(restyle.createdAt, startOfUtcDay(now)));

  return decideRestyleLimit({
    visitorRestylesToday: counts?.visitorRestylesToday ?? 0,
    siteRestylesToday: counts?.siteRestylesToday ?? 0,
    now,
  });
}

export async function readRestyleLimit(
  visitor: string,
  now: Date,
): Promise<RestyleLimitDecision> {
  return restylesToday(database, visitor, now);
}

export async function reserveRestyle(
  visitor: string,
  now: Date,
): Promise<ReservedOrLimited> {
  return database.transaction(async (transaction) => {
    await transaction.execute(
      sql`select pg_advisory_xact_lock(${restyleLimitLock}::bigint)`,
    );

    const limit = await restylesToday(transaction, visitor, now);

    if (limit.kind === "limited") {
      return limit;
    }

    const [row] = await transaction
      .insert(restyle)
      .values({ visitor, outcome: "model error" })
      .returning({ id: restyle.id });

    if (row === undefined) {
      throw new Error("the reserved restyle was not returned");
    }

    return {
      kind: "reserved",
      restyleId: row.id,
      restylesLeft: limit.restylesLeft - 1,
    };
  });
}

export async function recordRestyleOutcome(
  restyleId: string,
  answer: ModelAnswer,
): Promise<void> {
  await database.transaction(async (transaction) => {
    await transaction
      .update(restyle)
      .set({ outcome: answer.kind })
      .where(eq(restyle.id, restyleId));

    if (answer.kind !== "refused" || answer.refusals.length === 0) {
      return;
    }

    await transaction.insert(restyleRefusal).values(
      answer.refusals.map(({ field, reason }) => ({
        restyleId,
        field,
        reason,
      })),
    );
  });
}

export async function countRestyleOutcomes(): Promise<OutcomeCount[]> {
  return database
    .select({ outcome: restyle.outcome, count: count() })
    .from(restyle)
    .groupBy(restyle.outcome);
}

export async function countRefusalReasons(): Promise<RefusalReasonCount[]> {
  return database
    .select({
      field: restyleRefusal.field,
      reason: restyleRefusal.reason,
      count: count(),
    })
    .from(restyleRefusal)
    .groupBy(restyleRefusal.field, restyleRefusal.reason)
    .orderBy(desc(count()));
}
