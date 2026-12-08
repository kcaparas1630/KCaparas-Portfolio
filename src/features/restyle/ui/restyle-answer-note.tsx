import { restyleLimit, type RestyleAnswer } from "@/entities/restyle";
import styles from "./restyle-answer-note.module.css";

type NoteState = RestyleAnswer["kind"] | "idle" | "working";

const stateNames: Record<NoteState, string> = {
  idle: "Ready",
  working: "Working",
  passed: "Passed",
  fixed: "Fixed for contrast",
  refused: "Refused",
  "model error": "Model error",
  "prompt empty": "Empty",
  "prompt too long": "Too long",
  limited: "Limit reached",
  unavailable: "Switched off",
};

function retryTime(retryAt: string): string {
  const at = new Date(retryAt);

  if (Number.isNaN(at.getTime())) return "later today";

  const today = at.toDateString() === new Date().toDateString();

  return at.toLocaleString(undefined, {
    ...(today ? {} : { weekday: "long" }),
    hour: "numeric",
    minute: "2-digit",
  });
}

function NoteMessage({ answer }: { answer: RestyleAnswer }) {
  switch (answer.kind) {
    case "passed": {
      return (
        <p>
          The theme passed bottega-ui&apos;s theme schema and its contrast
          check, and it is applied.
        </p>
      );
    }

    case "fixed": {
      return (
        <>
          <p>
            The theme passed bottega-ui&apos;s theme schema, but{" "}
            {answer.fixes.length === 1
              ? "one colour read"
              : `${String(answer.fixes.length)} colours read`}{" "}
            a little under the 4.5:1 contrast words need. bottega-ui moved{" "}
            {answer.fixes.length === 1 ? "it" : "them"} just far enough:
          </p>
          <ul className={styles.fixes}>
            {answer.fixes.map(({ field, from, to }) => (
              <li key={field}>
                <code className={styles.field}>{field}</code>{" "}
                <span className={styles.colour}>
                  <span
                    className={styles.swatch}
                    style={{ background: from }}
                    aria-hidden="true"
                  />
                  {from}
                </span>{" "}
                to{" "}
                <span className={styles.colour}>
                  <span
                    className={styles.swatch}
                    style={{ background: to }}
                    aria-hidden="true"
                  />
                  {to}
                </span>
              </li>
            ))}
          </ul>
          <p>
            The rest is as Claude sent it, and the theme is applied with{" "}
            {answer.fixes.length === 1 ? "this change" : "these changes"}.
          </p>
        </>
      );
    }

    case "refused": {
      return (
        <>
          <p>The server would not apply this theme:</p>
          <ul className={styles.refusals}>
            {answer.refusals.map(({ field, reason }) => (
              <li key={`${field} ${reason}`}>
                {!reason.startsWith(`${field} `) && (
                  <>
                    <code className={styles.field}>
                      {field || "theme"}
                    </code>{" "}
                  </>
                )}
                {reason}
              </li>
            ))}
          </ul>
          <p>Nothing changed. Try another prompt.</p>
        </>
      );
    }

    case "model error": {
      return (
        <p>
          The model did not give a usable answer. Nothing changed. Try again, or
          put it another way.
        </p>
      );
    }

    case "prompt empty": {
      return <p>Describe a look first. Nothing was sent to the model.</p>;
    }

    case "prompt too long": {
      return (
        <p>
          Your prompt has {answer.promptLength} characters. The limit is{" "}
          {restyleLimit.promptLength}. Nothing was sent to the model.
        </p>
      );
    }

    case "limited": {
      return (
        <p>
          You have used today&apos;s restyles, or the site has. The prompt opens
          again at {retryTime(answer.retryAt)}.
        </p>
      );
    }

    case "unavailable": {
      return <p>Restyle is switched off for now. Kent&apos;s design stays.</p>;
    }
  }
}

interface Properties {
  id: string;
  answer: RestyleAnswer | undefined;
  working: boolean;
}

export function RestyleAnswerNote({ id, answer, working }: Properties) {
  const state: NoteState = working ? "working" : (answer?.kind ?? "idle");

  return (
    <div className={styles.note} id={id} data-state={state} role="status">
      <span className={styles.state}>{stateNames[state]}</span>
      <div className={styles.message}>
        {state === "idle" && (
          <p>
            Your prompt goes to Claude. The server checks what comes back before
            anything changes.
          </p>
        )}
        {state === "working" && <p>Asking Claude for a theme…</p>}
        {!working && answer !== undefined && <NoteMessage answer={answer} />}
      </div>
    </div>
  );
}
