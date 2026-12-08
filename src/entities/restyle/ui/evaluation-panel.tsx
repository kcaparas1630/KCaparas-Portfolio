import { Table, TableBody, TableRow } from "@/shared/ui";
import {
  restyleLimit,
  restyleOutcomeNames,
  restyleOutcomes,
  type RestyleEvaluation,
} from "../model/restyle";
import styles from "./evaluation-panel.module.css";

function plural(count: number, one: string, many: string): string {
  return `${String(count)} ${count === 1 ? one : many}`;
}

const outcomeColumns = [
  { id: "outcome", label: "Restyle outcome" },
  { id: "count", label: "Restyles", numeric: true },
];

const refusalColumns = [
  { id: "reason", label: "Why" },
  { id: "count", label: "Times", numeric: true },
];

function EvaluationTables({ evaluation }: { evaluation: RestyleEvaluation }) {
  const total = restyleOutcomes.reduce(
    (sum, outcome) => sum + evaluation.counts[outcome],
    0,
  );

  if (total === 0) {
    return (
      <p className={styles.lead}>
        No restyle has reached Claude yet. The first one will be counted here.
      </p>
    );
  }

  const { passed, fixed, refused } = evaluation.counts;
  const modelErrors = evaluation.counts["model error"];
  const endings = [
    passed + fixed > 0 &&
      `${String(passed + fixed)} changed the page${fixed > 0 ? `, ${String(fixed)} of them after a contrast fix` : ""}`,
    refused > 0 && `${String(refused)} the server refused`,
    modelErrors > 0 &&
      `${String(modelErrors)} ended without a usable theme from Claude`,
  ].filter((ending) => ending !== false);

  return (
    <>
      <p className={styles.lead}>
        {plural(total, "restyle has", "restyles have")} reached Claude:{" "}
        {endings.length > 1
          ? `${endings.slice(0, -1).join(", ")} and ${endings.at(-1) ?? ""}`
          : endings[0]}
        .
      </p>
      <div className={styles.tables}>
        <Table
          caption="Restyles that reached Claude"
          description="No prompt is stored or shown."
          columns={outcomeColumns}
        >
          <TableBody>
            {restyleOutcomes.map((outcome) => (
              <TableRow
                key={outcome}
                cells={{
                  outcome: restyleOutcomeNames[outcome],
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
            {evaluation.refusals.map(({ field, reason, count }) => (
              <TableRow key={`${field} ${reason}`} cells={{ reason, count }} />
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

export function EvaluationPanel({
  evaluation,
}: {
  evaluation: RestyleEvaluation | undefined;
}) {
  return (
    <section
      className={styles.panel}
      id="evaluation"
      aria-labelledby="evaluation-title"
    >
      <h3 className={styles.title} id="evaluation-title">
        Every restyle, counted
      </h3>
      {evaluation === undefined ? (
        <p className={styles.unread}>
          The counts can&apos;t be read right now. Try this page again later.
        </p>
      ) : (
        <EvaluationTables evaluation={evaluation} />
      )}
      <p className={styles.limits}>
        The limits: {restyleLimit.perVisitorPerDay} restyles per visitor a day,{" "}
        {restyleLimit.siteWidePerDay} a day across the whole site, and a prompt
        of at most {restyleLimit.promptLength} characters. Counts refresh within
        the hour.
      </p>
    </section>
  );
}
