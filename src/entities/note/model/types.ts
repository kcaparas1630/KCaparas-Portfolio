export const TOPICS = ["feedback", "idea", "collab", "hello"] as const;
export type Topic = (typeof TOPICS)[number];

export type NoteStatus = "approved" | "pending" | "rejected" | "deleted";

export type ModerationVerdict = "approve" | "flag";

export interface ModerationResult {
  verdict: ModerationVerdict;
  confidence: number;
  reason: string;
}

export interface Submission {
  name: string;
  topic: Topic;
  body: string;
}

export interface Note {
  id: string;
  name: string;
  topic: Topic;
  body: string;
  createdAt: string;
  status: NoteStatus;
  verdict: string;
  confidence: number;
  reason: string;
  deletedAt?: string;
}

export interface PublicNote {
  id: string;
  name: string;
  topic: Topic;
  body: string;
  createdAt: string;
}

export function toPublicNote(note: Note): PublicNote {
  return {
    id: note.id,
    name: note.name,
    topic: note.topic,
    body: note.body,
    createdAt: note.createdAt,
  };
}

export const MODERATION_QUEUES = ["pending", "approved", "rejected"] as const;
export type ModerationQueue = (typeof MODERATION_QUEUES)[number];
