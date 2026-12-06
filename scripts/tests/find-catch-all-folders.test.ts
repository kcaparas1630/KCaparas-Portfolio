import { findCatchAllFolders } from "../find-catch-all-folders";

describe("finding catch-all folders in the site", () => {
  it("reports a layer named for no purpose", () => {
    expect(findCatchAllFolders(["src/common/a.ts"])).toEqual(["src/common"]);
  });

  it("reports a slice named for no purpose", () => {
    expect(findCatchAllFolders(["src/widgets/helpers/ui/a.tsx"])).toEqual([
      "src/widgets/helpers",
    ]);
  });

  it("reports a catch-all folder directly under the server", () => {
    expect(findCatchAllFolders(["src/server/lib/storage.ts"])).toEqual([
      "src/server/lib",
    ]);
  });

  it("allows lib as a segment inside a slice", () => {
    expect(findCatchAllFolders(["src/widgets/board/lib/fall.ts"])).toEqual([]);
  });

  it("allows lib as a segment of the shared layer, which has no slices", () => {
    expect(findCatchAllFolders(["src/shared/lib/scatter.ts"])).toEqual([]);
  });

  it("reports a catch-all name whatever its case", () => {
    expect(findCatchAllFolders(["src/entities/Utils/a.ts"])).toEqual([
      "src/entities/Utils",
    ]);
  });

  it("reports each catch-all folder once", () => {
    expect(
      findCatchAllFolders(["src/server/lib/a.ts", "src/server/lib/b.ts"]),
    ).toEqual(["src/server/lib"]);
  });

  it("ignores folders outside src", () => {
    expect(findCatchAllFolders(["scripts/lib/a.ts"])).toEqual([]);
  });
});
