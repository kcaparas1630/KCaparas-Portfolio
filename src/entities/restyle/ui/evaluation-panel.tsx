import { Table, TableBody, TableRow } from "@/shared/ui";
import {
  restyleLimit,
  restyleOutcomes,
  type RestyleEvaluation,
  type RestyleOutcome,
} from "../model/restyle";
import styles from "./evaluation-panel.module.css";

const outcomeNames: Record<RestyleOutcome, string> = {
  passed: "Passed the schema and contrast checks",
  fixed: "Fixed by the server to reach contrast",
  refused: "Refused",
  "model error": "The model gave no usable answer",
};

const outcomeColumns = [
  { id: "outcome", label: "Restyle outcome" },
  { id: "count", label: "Restyles", numeric: true },
];

const refusalColumns = [
  { id: "reason", label: "Why" },
  { id: "count", label: "Times", numeric: true },
];

export function EvaluationPanel({
  evaluation,
}: {
  evaluation: RestyleEvaluation;
}) {
  const total = restyleOutcomes.reduce(
    (sum, outcome) => sum + evaluation.counts[outcome],
    0,
  );

  return (
    <section className={styles.panel} aria-labelledby="evaluation-title">
      <h3 className={styles.title} id="evaluation-title">
        Every restyle, counted
      </h3>
      <div className={styles.tables}>
        <Table
          caption="Restyles that reached the model"
          description={`${String(total)} in all. No prompt is stored or shown.`}
          columns={outcomeColumns}
        >
          <TableBody>
            {restyleOutcomes.map((outcome) => (
              <TableRow
                key={outcome}
                cells={{
                  outcome: outcomeNames[outcome],
                  count: evaluation.counts[outcome],
                }}
              />
            ))}
          </TableBody>
        </Table>
        <Table
          caption="Refusals, grouped"
          description="Each reason the server gave, and how often."
          empty="No restyle has been refused yet."
          columns={refusalColumns}
        >
          <TableBody>
            {evaluation.refusals.map(({ reason, count }) => (
              <TableRow key={reason} cells={{ reason, count }} />
            ))}
          </TableBody>
        </Table>
      </div>
      <p className={styles.limits}>
        The limits: {restyleLimit.perVisitorPerDay} restyles per visitor a day,{" "}
        {restyleLimit.siteWidePerDay} a day across the whole site, and a prompt
        of at most {restyleLimit.promptLength} characters. Counts refresh within
        the hour.
      </p>
    </section>
  );
}
