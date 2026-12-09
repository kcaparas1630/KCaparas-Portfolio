import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

const condensedBlack = await readFile(
  join(
    process.cwd(),
    "node_modules",
    "@fontsource",
    "barlow-condensed",
    "files",
    "barlow-condensed-latin-900-normal.woff",
  ),
);

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#13261f",
        color: "#f5c400",
        fontFamily: "Barlow Condensed",
        fontSize: 54,
        fontWeight: 900,
        lineHeight: 1,
      }}
    >
      K<span style={{ color: "#e0573f" }}>.</span>
    </div>,
    {
      ...size,
      fonts: [{ name: "Barlow Condensed", data: condensedBlack, weight: 900 }],
    },
  );
}
