import { withCarriedQuery } from "../carried-query";

describe("an internal link carrying the page's query forward", () => {
  it("adds the carried query to a link to another page", () => {
    expect(withCarriedQuery("/projects", "theme=abc")).toBe(
      "/projects?theme=abc",
    );
  });

  it("leaves a link alone when nothing is carried", () => {
    expect(withCarriedQuery("/projects", "")).toBe("/projects");
  });

  it("keeps the link's anchor after the query", () => {
    expect(withCarriedQuery("/#ai", "theme=abc")).toBe("/?theme=abc#ai");
  });

  it("keeps the link's own query and replaces a stale carried value", () => {
    expect(withCarriedQuery("/blog?page=2&theme=old", "theme=abc")).toBe(
      "/blog?page=2&theme=abc",
    );
  });

  it("never carries the query to another site", () => {
    expect(withCarriedQuery("//elsewhere.example/", "theme=abc")).toBe(
      "//elsewhere.example/",
    );
  });
});
