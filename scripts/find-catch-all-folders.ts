export const catchAllNames = ["lib", "utils", "helpers", "common"];

const source = "src/";
const layersWithoutSlices = new Set(["shared", "app"]);

function listLayerAndSliceFolders(filePath: string) {
  if (!filePath.startsWith(source)) {
    return [];
  }

  const folders = filePath.slice(source.length).split("/").slice(0, -1);
  const [layer] = folders;
  const depths = [1];

  if (layer !== undefined && !layersWithoutSlices.has(layer)) {
    depths.push(2);
  }

  return depths
    .filter((depth) => depth <= folders.length)
    .map((depth) => folders.slice(0, depth));
}

function isCatchAll(folders: readonly string[]) {
  const name = folders.at(-1)?.toLowerCase() ?? "";

  return catchAllNames.includes(name);
}

export function findCatchAllFolders(filePaths: readonly string[]) {
  const catchAll = filePaths
    .flatMap(listLayerAndSliceFolders)
    .filter(isCatchAll)
    .map((folders) => `${source}${folders.join("/")}`);

  return [...new Set(catchAll)];
}
