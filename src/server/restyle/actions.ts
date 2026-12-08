"use server";

import type { RestyleAnswer } from "@/entities/restyle";

export async function restyle(prompt: string): Promise<RestyleAnswer> {
  await Promise.resolve(prompt);

  return { kind: "unavailable" };
}
