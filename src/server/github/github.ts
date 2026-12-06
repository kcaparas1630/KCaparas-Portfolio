import "server-only";
import { environment } from "@/server/environment";
import { readProjectFacts, type ProjectFacts } from "./project-facts";

export const FACTS_REVALIDATE_SECONDS = 3600;

function requestGitHub(path: string): Promise<Response> {
  return fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(environment.GITHUB_TOKEN && {
        Authorization: `Bearer ${environment.GITHUB_TOKEN}`,
      }),
    },
    next: { revalidate: FACTS_REVALIDATE_SECONDS },
  });
}

export function getProjectFacts(
  repository: string | undefined,
): Promise<ProjectFacts | undefined> {
  if (!repository) return Promise.resolve(undefined);

  return readProjectFacts(repository, requestGitHub);
}
