import {
  noLookRefusal,
  plainFieldName,
  refusalInPlainWords,
  splitFixesBySize,
  restyleLimit,
  restyleOutcomeNames,
  suggestionsFor,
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

const countWords = [
  "no",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
];

function counted(count: number, one: string, many: string): string {
  return `${countWords[count] ?? String(count)} ${count === 1 ? one : many}`;
}

function listed(names: string[]): string {
  const withThe = names.map((name) => `the ${name}`);
  const last = withThe.pop() ?? "";

  return withThe.length === 0 ? last : `${withThe.join(", ")} and ${last}`;
}

function sentenceStart(words: string): string {
  return `${words.charAt(0).toUpperCase()}${words.slice(1)}`;
}

function ColourChip({ colour }: { colour: string }) {
  return (
    <span className={styles.colour}>
      <span
        className={styles.swatch}
        style={{ background: colour }}
        aria-hidden="true"
      />
      {colour}
    </span>
  );
}

interface ColourMove {
  field: string;
  before: string;
  after: string;
}

function ColourMoves({
  moves,
  beforeLabel,
}: {
  moves: ColourMove[];
  beforeLabel: string;
}) {
  return (
    <ul className={styles.moves}>
      {moves.map(({ field, before, after }) => (
        <li key={field}>
          <span className={styles.field}>{plainFieldName(field)}</span>
          <span className={styles.pair}>
            <span className={styles.label}>{beforeLabel}</span>
            <ColourChip colour={before} />
            <span className={styles.label}>now</span>
            <ColourChip colour={after} />
          </span>
        </li>
      ))}
    </ul>
  );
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
      const fromTheAsk = answer.changesFromTheAsk ?? [];
      const { noticeable, slight } = splitFixesBySize(answer.fixes);

      return (
        <>
          {fromTheAsk.length > 0 && (
            <>
              <p>
                {fromTheAsk.length === 1
                  ? "One colour you asked for can't be read on this site, so the page wears the closest one that can:"
                  : `${sentenceStart(counted(fromTheAsk.length, "colour", "colours"))} you asked for can't be read on this site, so the page wears the closest ones that can:`}
              </p>
              <ColourMoves
                beforeLabel="asked"
                moves={fromTheAsk.map(({ field, asked, shown }) => ({
                  field,
                  before: asked,
                  after: shown,
                }))}
              />
            </>
          )}
          {noticeable.length > 0 && (
            <>
              <p>
                The site moved {counted(noticeable.length, "colour", "colours")}{" "}
                so every word reads at 4.5:1:
              </p>
              <ColourMoves
                beforeLabel="was"
                moves={noticeable.map(({ field, from, to }) => ({
                  field,
                  before: from,
                  after: to,
                }))}
              />
            </>
          )}
          {slight.length > 0 && (
            <p>
              The site {noticeable.length > 0 ? "also " : ""}nudged{" "}
              {listed(
                slight.map(({ field }) => plainFieldName(field).toLowerCase()),
              )}{" "}
              slightly, so every word reads at 4.5:1.
            </p>
          )}
        </>
      );
    }

    case "refused": {
      const suggestions = suggestionsFor(answer.refusals);
      const [only] = answer.refusals;
      const cost = answer.restyleGivenBack
        ? "This try didn't use one of today's restyles."
        : "This try still used one of today's restyles, because the site couldn't record the refusal.";

      if (
        answer.refusals.length === 1 &&
        only?.field === noLookRefusal.field &&
        only.reason === noLookRefusal.reason
      ) {
        const { problem, suggestion } = refusalInPlainWords(only);

        return (
          <>
            <p>
              {problem} Nothing changed. {cost}
            </p>
            <p>{suggestion}</p>
          </>
        );
      }

      return (
        <>
          <p>
            The server would not apply this theme, so nothing changed. {cost}
          </p>
          <ul className={styles.refusals}>
            {answer.refusals.map((refusal) => {
              const { problem, detail } = refusalInPlainWords(refusal);

              return (
                <li key={`${refusal.field} ${refusal.reason}`}>
                  {problem}
                  <span className={styles.detail}>{detail}</span>
                </li>
              );
            })}
          </ul>
          {suggestions.length === 1 ? (
            <p>{suggestions[0]}</p>
          ) : (
            <>
              <p>To get a theme through:</p>
              <ul className={styles.refusals}>
                {suggestions.map((suggestion) => (
                  <li key={suggestion}>{suggestion}</li>
                ))}
              </ul>
            </>
          )}
        </>
      );
    }

    case "model error": {
      return (
        <p>
          Claude didn&apos;t send a usable theme, so nothing changed. This try
          still used one of today&apos;s restyles, since it reached Claude. Try
          again, or describe the look another way.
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
      return (
        <p>
          Restyle can&apos;t reach Claude right now, so Kent&apos;s design
          stays. The saved restyles above still work.
        </p>
      );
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
  fixed: "Theme applied, with some colours moved so every word reads.",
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
            Describe a mood, a place or some colours. Only the look changes,
            never a word, and a refused try is free.
          </p>
        )}
        {state === "working" && <p>Asking Claude for a theme…</p>}
        {!working && answer !== undefined && <NoteMessage answer={answer} />}
      </div>
    </div>
  );
}
