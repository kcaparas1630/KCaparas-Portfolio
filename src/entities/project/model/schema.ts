import { z } from "zod";

export const ProjectStatusSchema = z.enum([
  "live",
  "broken",
  "wip",
  "archived",
  "job",
]);
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;

export const ProjectFrontmatterSchema = z.object({
  name: z.string(),
  status: ProjectStatusSchema,
  description: z.string(),
  projectType: z.string().optional(),
  cardLine: z.string().optional(),
  featured: z.number().int().positive().optional(),
  image: z.string().startsWith("/").optional(),
  lastUpdated: z.coerce.date().optional(),
  latestRelease: z.string().optional(),
  tags: z.array(z.string()),
  repo: z.url().optional(),
  demo: z.url().optional(),
  date: z.coerce.date().optional(),
  draft: z.boolean().default(false),
});

export type ProjectFrontmatter = z.output<typeof ProjectFrontmatterSchema>;

export interface Project {
  id: string;
  data: ProjectFrontmatter;
  s3Key: string;
}
