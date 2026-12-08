"use server";

import Anthropic from "@anthropic-ai/sdk";
import { headers } from "next/headers";
import type {
  RestyleAllowance,
  RestyleAnswer,
} from "@/entities/restyle/model/restyle";
import { environment } from "@/server/environment";
import {
  readRestyleLimit,
  recordRestyleOutcome,
  reserveRestyle,
} from "./restyle-record";
import { allowanceFrom } from "./restyle-limit";
import {
  decideRestyleStep,
  type RestyleProgress,
  type RestyleReservation,
} from "./restyle-step";
import { askForTheme } from "./theme-model";
import { hashVisitor, readVisitorAddress } from "./visitor";

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

async function visitorHash(salt: string, now: Date): Promise<string> {
  return hashVisitor({
    salt,
    now,
    address: readVisitorAddress(await headers()),
  });
}

export async function restyleAllowance(): Promise<RestyleAllowance> {
  const salt = environment.RESTYLE_SALT;

  if (environment.ANTHROPIC_API_KEY === undefined || salt === undefined) {
    return { kind: "unavailable" };
  }

  const now = new Date();

  try {
    return allowanceFrom(
      await readRestyleLimit(await visitorHash(salt, now), now),
    );
  } catch (error) {
    console.error(
      `restyle: could not read the restyle limit: ${describeError(error)}`,
    );

    return { kind: "unavailable" };
  }
}

async function reserveRestyleForVisitor(
  salt: string,
): Promise<RestyleReservation> {
  const now = new Date();

  try {
    return await reserveRestyle(await visitorHash(salt, now), now);
  } catch (error) {
    console.error(
      `restyle: could not reserve a restyle: ${describeError(error)}`,
    );

    return { kind: "not stored" };
  }
}

async function recordOutcome(
  ...outcome: Parameters<typeof recordRestyleOutcome>
): Promise<boolean> {
  try {
    await recordRestyleOutcome(...outcome);

    return true;
  } catch (error) {
    console.error(
      `restyle: could not record a restyle outcome: ${describeError(error)}`,
    );

    return false;
  }
}

export async function restyle(prompt: unknown): Promise<RestyleAnswer> {
  const { ANTHROPIC_API_KEY: apiKey, RESTYLE_SALT: salt } = environment;
  let progress: RestyleProgress = {
    stage: "asked",
    secrets:
      apiKey === undefined || salt === undefined ? undefined : { apiKey, salt },
    prompt,
  };

  for (;;) {
    const step = decideRestyleStep(progress);

    switch (step.kind) {
      case "answer": {
        return step.answer;
      }

      case "reserve": {
        progress = {
          stage: "reserved",
          secrets: step.secrets,
          prompt: step.prompt,
          reservation: await reserveRestyleForVisitor(step.secrets.salt),
        };
        break;
      }

      case "ask the model": {
        progress = {
          stage: "answered",
          restyleId: step.restyleId,
          restylesLeft: step.restylesLeft,
          answer: await askForTheme(
            new Anthropic({
              apiKey: step.secrets.apiKey,
              timeout: 20_000,
              maxRetries: 1,
            }),
            step.prompt,
          ),
        };
        break;
      }

      case "record the outcome": {
        progress = {
          stage: "recorded",
          stored: await recordOutcome(step.restyleId, step.answer),
          restylesLeft: step.restylesLeft,
          answer: step.answer,
        };
        break;
      }
    }
  }
}
