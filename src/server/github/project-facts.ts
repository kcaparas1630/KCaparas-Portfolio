import { z } from "zod";

export interface ProjectFacts {
  lastUpdated: Date;
  latestRelease?: string;
}

export type GitHubRequest = (path: string) => Promise<Response>;

const GITHUB_REPOSITORY =
  /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/;

const commitsSchema = z.tuple(
  [
    z.object({
      commit: z.object({ committer: z.object({ date: z.iso.datetime() }) }),
    }),
  ],
  z.unknown(),
);

const releaseSchema = z.object({ tag_name: z.string() });

async function readJson(response: Response, what: string): Promise<unknown> {
  if (!response.ok)
    throw new Error(`GitHub answered ${String(response.status)} for ${what}.`);

  return response.json();
}

export async function readProjectFacts(
  repository: string,
  request: GitHubRequest,
): Promise<ProjectFacts | undefined> {
  const match = GITHUB_REPOSITORY.exec(repository);
  if (!match) return undefined;

  const path = `/repos/${match[1] ?? ""}/${match[2] ?? ""}`;
  const [commits, release] = await Promise.all([
    request(`${path}/commits?per_page=1`),
    request(`${path}/releases/latest`),
  ]);

  const [latest] = commitsSchema.parse(
    await readJson(commits, "the latest commit"),
  );
  const facts: ProjectFacts = {
    lastUpdated: new Date(latest.commit.committer.date),
  };
  if (release.status === 404) return facts;

  return {
    ...facts,
    latestRelease: releaseSchema.parse(
      await readJson(release, "the latest release"),
    ).tag_name,
  };
}
