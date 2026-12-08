import {
  restyleLimit,
  type RestyleAnswer,
} from "@/entities/restyle/model/restyle";

export type PromptCheck =
  | { kind: "accepted"; prompt: string }
  | Extract<RestyleAnswer, { kind: "prompt too long" | "refused" }>;

export function checkPrompt(prompt: unknown): PromptCheck {
  const trimmed = typeof prompt === "string" ? prompt.trim() : "";

  if (trimmed.length === 0) {
    return {
      kind: "refused",
      refusals: [{ field: "prompt", reason: "is empty" }],
    };
  }

  if (trimmed.length > restyleLimit.promptLength) {
    return { kind: "prompt too long", promptLength: restyleLimit.promptLength };
  }

  return { kind: "accepted", prompt: trimmed };
}
