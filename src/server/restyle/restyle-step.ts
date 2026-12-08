import type {
  LimitedAnswer,
  RestyleAnswer,
} from "@/entities/restyle/model/restyle";
import { checkPrompt } from "./prompt";
import type { ModelAnswer } from "./theme-model";

export interface RestyleSecrets {
  apiKey: string;
  salt: string;
}

export type RestyleReservation =
  | LimitedAnswer
  | { kind: "reserved"; restyleId: string; restylesLeft: number }
  | { kind: "not stored" };

export type RestyleProgress =
  | {
      stage: "asked";
      secrets: RestyleSecrets | undefined;
      prompt: unknown;
    }
  | {
      stage: "reserved";
      secrets: RestyleSecrets;
      prompt: string;
      reservation: RestyleReservation;
    }
  | {
      stage: "answered";
      restyleId: string;
      restylesLeft: number;
      answer: ModelAnswer;
    }
  | {
      stage: "recorded";
      stored: boolean;
      restylesLeft: number;
      answer: ModelAnswer;
    };

export type RestyleStep =
  | { kind: "answer"; answer: RestyleAnswer }
  | { kind: "reserve"; secrets: RestyleSecrets; prompt: string }
  | {
      kind: "ask the model";
      secrets: RestyleSecrets;
      prompt: string;
      restyleId: string;
      restylesLeft: number;
    }
  | {
      kind: "record the outcome";
      restyleId: string;
      restylesLeft: number;
      answer: ModelAnswer;
    };

export function decideRestyleStep(progress: RestyleProgress): RestyleStep {
  if (progress.stage === "recorded") {
    const { answer, restylesLeft, stored } = progress;

    return {
      kind: "answer",
      answer:
        answer.kind === "refused"
          ? {
              ...answer,
              restylesLeft: restylesLeft + (stored ? 1 : 0),
              restyleGivenBack: stored,
            }
          : { ...answer, restylesLeft },
    };
  }

  if (progress.stage === "answered") {
    return {
      kind: "record the outcome",
      restyleId: progress.restyleId,
      restylesLeft: progress.restylesLeft,
      answer: progress.answer,
    };
  }

  if (progress.stage === "reserved") {
    const { reservation } = progress;

    switch (reservation.kind) {
      case "reserved": {
        return {
          kind: "ask the model",
          secrets: progress.secrets,
          prompt: progress.prompt,
          restyleId: reservation.restyleId,
          restylesLeft: reservation.restylesLeft,
        };
      }

      case "limited": {
        return { kind: "answer", answer: reservation };
      }

      case "not stored": {
        return { kind: "answer", answer: { kind: "unavailable" } };
      }
    }
  }

  const { secrets } = progress;

  if (secrets === undefined) {
    return { kind: "answer", answer: { kind: "unavailable" } };
  }

  const checked = checkPrompt(progress.prompt);

  if (checked.kind !== "accepted") {
    return { kind: "answer", answer: checked };
  }

  return { kind: "reserve", secrets, prompt: checked.prompt };
}
