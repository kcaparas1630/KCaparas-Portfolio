import type { ThemeRefusal } from "bottega-ui/tokens";
import {
  restyleLimit,
  restyleOutcomeNames,
  type RestyleAnswer,
} from "@/entities/restyle";
import styles from "./restyle-answer-note.module.css";

type NoteState = RestyleAnswer["kind"] | "idle" | "working";

const stateNames: Record<NoteState, string> = {
  ...restyleOutcomeNames,
  idle: "Ready",
  working: "Working",
  "prompt empty": "Empty",
  "prompt too long": "Too long",
  limited: "Limit reached",
  unavailable: "Switched off",
};

const countWords = ["no", "one", "two", "three", "four", "five", "six"];

function counted(count: number, one: string, many: string): string {
  return `${countWords[count] ?? String(count)} ${count === 1 ? one : many}`;
}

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

function refusalHint(refusals: ThemeRefusal[]): string {
  const reasons = refusals.map(({ reason }) => reason).join(" ");

  if (reasons.includes(" reads at ")) {
    return "Ask for more difference between the light and dark colours, or name the colours you want.";
  }

  if (reasons.includes("font families")) {
    return "This site offers Barlow, Barlow Condensed and Martian Mono. Name one of them, or leave the typeface out.";
  }

  return "Describe the look another way.";
}

function NoteMessage({ answer }: { answer: RestyleAnswer }) {
  switch (answer.kind) {
    case "passed": {
      return (
        <p>
          The theme passed bottega-ui&apos;s schema and every contrast check,
          and the page now wears it.
        </p>
      );
    }

    case "fixed": {
      return (
        <>
          <p>
            Claude&apos;s theme was close. bottega-ui nudged{" "}
            {counted(answer.fixes.length, "colour", "colours")} until words read
            at 4.5:1:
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
          <p>Everything else is as Claude sent it.</p>
        </>
      );
    }

    case "refused": {
      return (
        <>
          <p>
            {answer.refusals.some(({ reason }) => reason.includes(" reads at "))
              ? "Some words would be too faint to read, so the server would not apply this theme:"
              : "The server would not apply this theme:"}
          </p>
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
          <p>Nothing changed. {refusalHint(answer.refusals)}</p>
        </>
      );
    }

    case "model error": {
      return (
        <p>
          Claude did not send a usable theme, so nothing changed. It still used
          one of today&apos;s restyles. Try again, or describe the look another
          way.
        </p>
      );
    }

    case "prompt empty": {
      return <p>Describe a look first. Nothing was sent to Claude.</p>;
    }

    case "prompt too long": {
      return (
        <p>
          Your prompt has {answer.promptLength} characters. The limit is{" "}
          {restyleLimit.promptLength}. Nothing was sent to Claude.
        </p>
      );
    }

    case "limited": {
      return answer.limitHit === "visitor" ? (
        <p>
          You have used your {restyleLimit.perVisitorPerDay} restyles for today.
          The prompt opens again at {retryTime(answer.retryAt)}.
        </p>
      ) : (
        <p>
          The site has had its {restyleLimit.siteWidePerDay} restyles for today.
          The prompt opens again at {retryTime(answer.retryAt)}.
        </p>
      );
    }

    case "unavailable": {
      return <p>Restyle is switched off for now. Kent&apos;s design stays.</p>;
    }
  }
}

interface Properties {
  answer: RestyleAnswer | undefined;
  working: boolean;
}

const announcements: Partial<Record<NoteState, string>> = {
  working: "Asking Claude for a theme.",
  passed: "Theme applied.",
  fixed: "Theme applied after a contrast fix.",
  refused: "Theme refused. Nothing changed.",
  "model error": "Claude sent no usable theme. Nothing changed.",
  "prompt empty": "Describe a look first.",
  "prompt too long": "The prompt is too long.",
  limited: "No restyles left for now.",
  unavailable: "Restyle is switched off.",
};

export function RestyleAnswerNote({ answer, working }: Properties) {
  const state: NoteState = working ? "working" : (answer?.kind ?? "idle");

  return (
    <div className={styles.note} data-state={state}>
      <p className="sr-only" role="status">
        {announcements[state] ?? ""}
      </p>
      <span className={styles.state}>{stateNames[state]}</span>
      <div className={styles.message}>
        {state === "idle" && (
          <p>
            Each try uses one of today&apos;s restyles, whatever comes back.
            Only the look changes: never a word, a link or a line of code.
          </p>
        )}
        {state === "working" && <p>Asking Claude for a theme…</p>}
        {!working && answer !== undefined && <NoteMessage answer={answer} />}
      </div>
    </div>
  );
}
