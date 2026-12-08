import { restyleLimit, type RestyleAnswer } from "@/entities/restyle";
import styles from "./restyle-answer-note.module.css";

type NoteState = RestyleAnswer["kind"] | "fixed" | "idle" | "working";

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
          The server checked the theme against bottega-ui&apos;s schema and for
          contrast, and it is applied.
        </p>
      );
    }

    case "refused": {
      return (
        <>
          <p>The server would not apply this theme:</p>
          <ul className={styles.refusals}>
            {answer.refusals.map(({ field, reason }) => (
              <li key={`${field} ${reason}`}>
                <code className={styles.field}>{field || "theme"}</code>{" "}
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
          You have used today&apos;s restyles, or the site has. Try again at{" "}
          {retryTime(answer.retryAt)}.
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
