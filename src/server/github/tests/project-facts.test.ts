import { readProjectFacts } from "../project-facts";

type Routes = Record<string, Response>;

function fakeGitHub(routes: Routes) {
  const asked: string[] = [];
  const request = (path: string) => {
    asked.push(path);

    return Promise.resolve(routes[path] ?? new Response("", { status: 404 }));
  };

  return { asked, request };
}

const json = (body: unknown) => new Response(JSON.stringify(body));
const commits = () =>
  json([{ commit: { committer: { date: "2026-12-04T10:00:00Z" } } }]);

describe("reading a project's facts from GitHub", () => {
  it("gives the date of the latest commit on the default branch and the newest release", async () => {
    const { request } = fakeGitHub({
      "/repos/kent/bottega-ui/commits?per_page=1": commits(),
      "/repos/kent/bottega-ui/releases/latest": json({ tag_name: "v0.1.2" }),
    });

    await expect(
      readProjectFacts("https://github.com/kent/bottega-ui", request),
    ).resolves.toEqual({
      lastUpdated: new Date("2026-12-04T10:00:00Z"),
      latestRelease: "v0.1.2",
    });
  });

  it("gives no release for a project that has never released", async () => {
    const { request } = fakeGitHub({
      "/repos/kent/diplex/commits?per_page=1": commits(),
    });

    await expect(
      readProjectFacts("https://github.com/kent/diplex", request),
    ).resolves.toEqual({ lastUpdated: new Date("2026-12-04T10:00:00Z") });
  });

  it("fails when GitHub cannot be reached, so the cached facts stay", async () => {
    const { request } = fakeGitHub({
      "/repos/kent/diplex/commits?per_page=1": new Response("", {
        status: 503,
      }),
    });

    await expect(
      readProjectFacts("https://github.com/kent/diplex", request),
    ).rejects.toThrow("503");
  });

  it("fails when the release lookup errors for a reason other than having no release", async () => {
    const { request } = fakeGitHub({
      "/repos/kent/diplex/commits?per_page=1": commits(),
      "/repos/kent/diplex/releases/latest": new Response("", { status: 500 }),
    });

    await expect(
      readProjectFacts("https://github.com/kent/diplex", request),
    ).rejects.toThrow("500");
  });

  it("gives no facts for a project whose repository is not on GitHub", async () => {
    const { asked, request } = fakeGitHub({});

    await expect(
      readProjectFacts("https://gitlab.com/kent/thing", request),
    ).resolves.toBeUndefined();
    expect(asked).toEqual([]);
  });
});
