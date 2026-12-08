"use server";

import Anthropic from "@anthropic-ai/sdk";
import { headers } from "next/headers";
import type { RestyleAnswer } from "@/entities/restyle/model/restyle";
import { environment } from "@/server/environment";
import { checkPrompt } from "./prompt";
import { decideRestyleLimit, startOfUtcDay } from "./restyle-limit";
import { countRestylesSince, recordRestyle } from "./restyle-record";
import { askForTheme } from "./theme-model";
import { hashVisitor, readVisitorAddress } from "./visitor";

export async function restyle(prompt: string): Promise<RestyleAnswer> {
  const { ANTHROPIC_API_KEY: apiKey, RESTYLE_SALT: salt } = environment;

  if (apiKey === undefined || salt === undefined) {
    return { kind: "unavailable" };
  }

  const checked = checkPrompt(prompt);

  if (checked.kind !== "accepted") {
    return checked;
  }

  const now = new Date();
  const visitor = hashVisitor({
    salt,
    now,
    address: readVisitorAddress(await headers()),
  });
  const limit = decideRestyleLimit({
    ...(await countRestylesSince(visitor, startOfUtcDay(now))),
    now,
  });

  if (limit.kind === "limited") {
    return limit;
  }

  const answer = await askForTheme(
    new Anthropic({ apiKey, timeout: 20_000, maxRetries: 1 }),
    checked.prompt,
  );

  await recordRestyle(visitor, answer);

  return answer;
}
