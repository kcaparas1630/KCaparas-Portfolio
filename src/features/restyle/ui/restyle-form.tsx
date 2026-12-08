"use client";

import {
  useEffect,
  useId,
  useState,
  useTransition,
  type SubmitEvent,
} from "react";
import {
  restyleLimit,
  type AppliedRestyleAnswer,
  type RestyleAnswer,
} from "@/entities/restyle";
import { restyle } from "@/server/restyle/actions";
import { Button, Field, Textarea } from "@/shared/ui";
import { RestyleAnswerNote } from "./restyle-answer-note";
import styles from "./restyle-form.module.css";

function charactersLeft(length: number, limit: number) {
  const left = limit - length;

  return left < 0
    ? `${String(-left)} over the limit of ${String(limit)}`
    : `${String(left)} of ${String(limit)} characters left`;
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
  const [working, startWorking] = useTransition();
  const noteId = useId();
  const limited = answer?.kind === "limited";
  const retryAt = answer?.kind === "limited" ? answer.retryAt : undefined;

  useEffect(() => {
    if (retryAt === undefined) return;

    const timer = setTimeout(
      () => {
        setAnswer(undefined);
      },
      Math.max(0, Date.parse(retryAt) - Date.now()),
    );

    return () => {
      clearTimeout(timer);
    };
  }, [retryAt]);

  function sendPrompt(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    startWorking(async () => {
      const received = await restyle(prompt);

      setAnswer(received);
      if (received.kind === "passed" || received.kind === "fixed") {
        onApplied(received);
      }
    });
  }

  return (
    <form className={styles.form} onSubmit={sendPrompt}>
      <Field
        label={label}
        help="A mood, a place, a thing. Claude answers with theme values only."
      >
        <Textarea
          name="prompt"
          rows={2}
          maxRows={4}
          required
          characterLimit={restyleLimit.promptLength}
          countName={charactersLeft}
          value={prompt}
          onChange={(event) => {
            setPrompt(event.currentTarget.value);
          }}
          placeholder="a night train timetable, dark and calm"
          disabled={limited}
          aria-describedby={noteId}
        />
      </Field>
      <Button
        className={styles.send}
        type="submit"
        variant="primary"
        loading={working}
        disabled={limited}
        forward
      >
        Restyle
      </Button>
      <RestyleAnswerNote id={noteId} answer={answer} working={working} />
    </form>
  );
}
