import "server-only";
import { appendAudit } from "./storage";

export interface AuditEvent {
  actor: string; // "system" or "admin"
  action: string; // e.g. "submit", "approve", "reject", "delete"
  noteId: string;
  before?: unknown;
  after?: unknown;
}

// Append-only event log. Best-effort: a logging failure must never break a
// submission, so we swallow and console.error instead of throwing.
export async function audit(event: AuditEvent): Promise<void> {
  try {
    await appendAudit({ ts: new Date().toISOString(), ...event });
  } catch (error) {
    console.error(
      "[wall] audit append failed:",
      error instanceof Error ? error.message : error,
    );
  }
}
