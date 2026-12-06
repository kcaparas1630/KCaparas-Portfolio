import "server-only";
import { appendAudit } from "./storage";

export interface AuditEvent {
  actor: string;
  action: string;
  noteId: string;
  before?: unknown;
  after?: unknown;
}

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
