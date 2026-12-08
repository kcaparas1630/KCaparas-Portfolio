"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useTransition,
  type SubmitEvent,
} from "react";
import {
  restyleLimit,
  type AppliedRestyleAnswer,
  type RestyleAllowance,
  type RestyleAnswer,
} from "@/entities/restyle";
import { restyle, restyleAllowance } from "@/server/restyle/actions";
import { Button, Field, Textarea } from "@/shared/ui";
import { RestyleAnswerNote } from "./restyle-answer-note";
import styles from "./restyle-form.module.css";

const examplePrompts = [
  "a seaside ice-cream stand",
  "a night train timetable, dark and calm",
  "a botanist's field notebook",
];

function charactersLeft(length: number, limit: number) {
  const left = limit - length;

  if (length === 0) return `Up to ${String(limit)} characters`;

  return left < 0
    ? `${String(-left)} over the limit of ${String(limit)}`
    : `${String(left)} of ${String(limit)} characters left`;
}

type ClosedAnswer = Extract<RestyleAnswer, { kind: "limited" | "unavailable" }>;

function closedBy(
  answer: RestyleAnswer | undefined,
  allowance: RestyleAllowance | undefined,
): ClosedAnswer | undefined {
  if (answer?.kind === "limited" || answer?.kind === "unavailable") {
    return answer;
  }

  if (answer === undefined && allowance?.kind !== "open") return allowance;

  return undefined;
}

function restylesLeftAfter(
  answer: RestyleAnswer | undefined,
  allowance: RestyleAllowance | undefined,
): number | undefined {
  if (answer !== undefined && "restylesLeft" in answer) {
    return answer.restylesLeft;
  }

  return allowance?.kind === "open" ? allowance.restylesLeft : undefined;
}

function choosePrompt(
  setPrompt: (prompt: string) => void,
  setAnswer: (answer: RestyleAnswer | undefined) => void,
  answer: RestyleAnswer | undefined,
  prompt: string,
) {
  setPrompt(prompt);
  if (answer?.kind !== "limited" && answer?.kind !== "unavailable") {
    setAnswer(undefined);
  }
}

function restylesLeftLine(left: number | undefined): string {
  if (left === undefined) return "Checking today's restyles…";

  if (left === 0) return "No restyles left today. Your last theme stays.";

  return `${String(left)} of ${String(restyleLimit.perVisitorPerDay)} restyles left today`;
}

interface Properties {
  onApplied: (answer: AppliedRestyleAnswer) => void;
  label?: string;
}

export function RestyleForm({
  onApplied,
  label = "Describe a look",
}: Properties) {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState<RestyleAnswer | undefined>();
  const [allowance, setAllowance] = useState<RestyleAllowance | undefined>();
  const [working, startWorking] = useTransition();
  const examplesId = useId();
  const form = useRef<HTMLFormElement>(null);
  const closed = closedBy(answer, allowance);
  const restylesLeft = restylesLeftAfter(answer, allowance);
  const shut = closed !== undefined || restylesLeft === 0;
  const tooLong = prompt.length > restyleLimit.promptLength;
  const retryAt = closed?.kind === "limited" ? closed.retryAt : undefined;

  const readAllowance = useCallback(() => {
    void restyleAllowance().then(setAllowance, () => {
      setAllowance({ kind: "unavailable" });
    });
  }, []);

  useEffect(readAllowance, [readAllowance]);

  useEffect(() => {
    if (retryAt === undefined) return;

    const timer = setTimeout(
      () => {
        setAnswer(undefined);
        readAllowance();
      },
      Math.max(0, Date.parse(retryAt) - Date.now()),
    );

    return () => {
      clearTimeout(timer);
    };
  }, [retryAt, readAllowance]);

  function sendPrompt(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (tooLong || shut) return;

    startWorking(async () => {
      const received = await restyle(prompt);

      setAnswer(received);
      if (received.kind === "passed" || received.kind === "fixed") {
        onApplied(received);
      }
    });
  }

  return (
    <form className={styles.form} onSubmit={sendPrompt} ref={form}>
      <Field label={label}>
        <Textarea
          name="prompt"
          rows={2}
          maxRows={4}
          required
          characterLimit={shut ? undefined : restyleLimit.promptLength}
          countName={charactersLeft}
          value={prompt}
          onChange={(event) => {
            choosePrompt(
              setPrompt,
              setAnswer,
              answer,
              event.currentTarget.value,
            );
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
              event.preventDefault();
              form.current?.requestSubmit();
            }
          }}
          placeholder="A mood, a place or a thing"
          disabled={shut}
        />
      </Field>
      {!shut && (
        <div
          className={styles.examples}
          role="group"
          aria-labelledby={examplesId}
        >
          <span className={styles.examplesLabel} id={examplesId}>
            Or start from
          </span>
          {examplePrompts.map((example) => (
            <Button
              key={example}
              className={styles.example}
              variant="quiet"
              onClick={() => {
                choosePrompt(setPrompt, setAnswer, answer, example);
                form.current?.querySelector("textarea")?.focus();
              }}
            >
              {example}
            </Button>
          ))}
        </div>
      )}
      <div className={styles.send}>
        <Button
          type="submit"
          variant="primary"
          loading={working}
          disabled={shut || tooLong || allowance === undefined}
          forward
        >
          Restyle
        </Button>
        {closed === undefined && (
          <span className={styles.left}>
            {restylesLeftLine(restylesLeft)}
            {!shut && (
              <span className={styles.shortcut}>
                <kbd>Ctrl</kbd> or <kbd>⌘</kbd> + <kbd>Enter</kbd> sends
              </span>
            )}
          </span>
        )}
      </div>
      <RestyleAnswerNote answer={answer ?? closed} working={working} />
    </form>
  );
}
