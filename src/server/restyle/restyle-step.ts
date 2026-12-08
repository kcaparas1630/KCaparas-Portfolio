import type { RestyleAnswer } from "@/entities/restyle/model/restyle";
import { checkPrompt } from "./prompt";
import type { ModelAnswer } from "./theme-model";

export interface RestyleSecrets {
  apiKey: string;
  salt: string;
}

export type RestyleReservation =
  | Extract<RestyleAnswer, { kind: "limited" }>
  | { kind: "reserved"; restyleId: string }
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
  | { stage: "answered"; restyleId: string; answer: ModelAnswer }
  | { stage: "recorded"; stored: boolean; answer: ModelAnswer };

export type RestyleStep =
  | { kind: "answer"; answer: RestyleAnswer }
  | { kind: "reserve"; secrets: RestyleSecrets; prompt: string }
  | {
      kind: "ask the model";
      secrets: RestyleSecrets;
      prompt: string;
      restyleId: string;
    }
  | { kind: "record the outcome"; restyleId: string; answer: ModelAnswer };

export function decideRestyleStep(progress: RestyleProgress): RestyleStep {
  if (progress.stage === "recorded") {
    return { kind: "answer", answer: progress.answer };
  }

  if (progress.stage === "answered") {
    return {
      kind: "record the outcome",
      restyleId: progress.restyleId,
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
