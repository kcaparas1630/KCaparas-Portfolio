import "server-only";
import type { ModerationResult, Note } from "@/entities/note/model/types";

export async function notifySlack(
  _note: Note,
  _verdict: ModerationResult,
): Promise<void> {
  return;
}
