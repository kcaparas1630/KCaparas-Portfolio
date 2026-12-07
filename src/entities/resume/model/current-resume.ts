import { z } from "zod";

const resumeKey = z.string().regex(/^resume\/[\w-]+\/[\w.-]+$/);

const currentResumeSchema = z.object({
  pdf: resumeKey,
  pages: z
    .array(
      z.object({
        image: resumeKey,
        width: z.number().positive(),
        height: z.number().positive(),
      }),
    )
    .min(1),
});

export type CurrentResume = z.infer<typeof currentResumeSchema>;

export function parseCurrentResume(
  text: string | undefined,
): CurrentResume | undefined {
  if (text === undefined) return undefined;

  return currentResumeSchema.parse(JSON.parse(text));
}
