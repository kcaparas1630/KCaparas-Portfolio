import "server-only";
import { TRPCError } from "@trpc/server";
import { nanoid } from "nanoid";
import { z } from "zod";
import { SubmissionSchema } from "@/entities/note/model/schema";
import type { ModerationResult, Note } from "@/entities/note/model/types";
import { environment } from "@/server/environment";
import { moderate, statusForVerdict } from "@/server/moderation/moderate";
import { audit } from "@/server/notes/audit";
import { checkRateLimit } from "@/server/rate-limit/rate-limit";
import { notifySlack } from "@/server/notes/slack";
import {
  createNote,
  getApprovedNotes,
  getDailyModerations,
  incrementDailyModerations,
} from "@/server/notes/storage";
import { normalizeWhitespace, screen } from "@/server/notes/validate";
import { publicProcedure, router } from "@/server/trpc/trpc";

export const wallRouter = router({
  list: publicProcedure
    .input(
      z
        .object({ limit: z.number().int().positive().max(100).default(100) })
        .default({ limit: 100 }),
    )
    .query(async ({ input }) => {
      try {
        return await getApprovedNotes({ limit: input.limit });
      } catch (error) {
        console.error("[wall] failed to load approved notes:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Wall unavailable.",
        });
      }
    }),

  submit: publicProcedure
    .input(SubmissionSchema)
    .mutation(async ({ ctx, input }) => {
      const screened = screen({ name: input.name, body: input.body });
      if (!screened.ok) {
        throw new TRPCError(
          screened.reason === undefined
            ? { code: "UNPROCESSABLE_CONTENT" }
            : { code: "UNPROCESSABLE_CONTENT", message: screened.reason },
        );
      }

      const rate = await checkRateLimit(ctx.ip);
      if (!rate.success) {
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message:
            "Slow down — you have hit the hourly limit. Try again later.",
        });
      }

      const submission = {
        name: normalizeWhitespace(input.name),
        topic: input.topic,
        body: normalizeWhitespace(input.body),
      };

      let result: ModerationResult;
      let moderated: boolean;
      const used = await getDailyModerations();
      if (used >= environment.WALL_DAILY_MAX_MODERATIONS) {
        result = {
          verdict: "flag",
          confidence: 0,
          reason: "daily_cap_reached",
        };
        moderated = false;
      } else {
        await incrementDailyModerations();

        const outcome = await moderate(submission);

        result = outcome.result;
        moderated = outcome.ok;
      }

      const status = statusForVerdict(result, environment.WALL_PUBLIC_RESULTS);
      const note: Note = {
        id: nanoid(12),
        name: submission.name,
        topic: submission.topic,
        body: submission.body,
        createdAt: new Date().toISOString(),
        status,
        verdict: JSON.stringify(result),
        confidence: result.confidence,
        reason: result.reason,
      };

      await createNote(note);

      await audit({
        actor: "system",
        action: "submit",
        noteId: note.id,
        after: {
          status,
          verdict: result.verdict,
          confidence: result.confidence,
          moderated,
        },
      });
      void notifySlack().catch(() => {});

      const clientStatus = status === "approved" ? "approved" : "pending";

      return { status: clientStatus, noteId: note.id } as const;
    }),
});
