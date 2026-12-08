import type {
  RestyleEvaluation,
  RestyleOutcome,
} from "@/entities/restyle/model/restyle";

export interface OutcomeCount {
  outcome: RestyleOutcome;
  count: number;
}

export interface RefusalReasonCount {
  field: string;
  reason: string;
  count: number;
}

export function buildRestyleEvaluation(
  outcomeCounts: OutcomeCount[],
  refusalCounts: RefusalReasonCount[],
): RestyleEvaluation {
  const countOf = (outcome: RestyleOutcome) =>
    outcomeCounts.find((row) => row.outcome === outcome)?.count ?? 0;

  return {
    counts: {
      passed: countOf("passed"),
      fixed: countOf("fixed"),
      refused: countOf("refused"),
      "model error": countOf("model error"),
    },
    refusals: refusalCounts
      .map(({ field, reason, count }) => ({ field, reason, count }))
      .toSorted(
        (first, second) =>
          second.count - first.count ||
          `${first.field} ${first.reason}`.localeCompare(
            `${second.field} ${second.reason}`,
          ),
      ),
  };
}
