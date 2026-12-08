import "server-only";
import { count, desc, gte, sql } from "drizzle-orm";
import { database } from "@/server/database";
import { restyle, restyleRefusal } from "@/server/database/schema";
import type { ModelAnswer } from "./theme-model";
import type { OutcomeCount, RefusalReasonCount } from "./restyle-evaluation";

export interface RestyleCounts {
  visitorRestylesToday: number;
  siteRestylesToday: number;
}

export async function countRestylesSince(
  visitor: string,
  since: Date,
): Promise<RestyleCounts> {
  const [row] = await database
    .select({
      siteRestylesToday: count(),
      visitorRestylesToday:
        sql<number>`count(*) filter (where ${restyle.visitor} = ${visitor})`.mapWith(
          Number,
        ),
    })
    .from(restyle)
    .where(gte(restyle.createdAt, since));

  return {
    visitorRestylesToday: row?.visitorRestylesToday ?? 0,
    siteRestylesToday: row?.siteRestylesToday ?? 0,
  };
}

export async function recordRestyle(
  visitor: string,
  answer: ModelAnswer,
): Promise<void> {
  await database.transaction(async (transaction) => {
    const [row] = await transaction
      .insert(restyle)
      .values({ visitor, outcome: answer.kind })
      .returning({ id: restyle.id });

    if (
      row === undefined ||
      answer.kind !== "refused" ||
      answer.refusals.length === 0
    ) {
      return;
    }

    await transaction.insert(restyleRefusal).values(
      answer.refusals.map(({ field, reason }) => ({
        restyleId: row.id,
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
