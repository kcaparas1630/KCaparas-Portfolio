import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_IMAGE } from "@/shared/lib/page-metadata";
import { HEADLINE, SPEC_SHEET } from "@/shared/lib/profile";

export const alt = SITE_IMAGE.alt;
export const size = { width: SITE_IMAGE.width, height: SITE_IMAGE.height };
export const contentType = "image/png";

const ink = "#13261f";
const yellow = "#f5c400";
const panel = "#fdfdfb";
const stone = "#e6ece8";
const line = "#cfe0d8";

function fontFile(packageName: string, file: string) {
  return readFile(
    join(
      process.cwd(),
      "node_modules",
      "@fontsource",
      packageName,
      "files",
      file,
    ),
  );
}

const [condensedBlack, condensedHeavy, barlow, barlowBold, mono] =
  await Promise.all([
    fontFile("barlow-condensed", "barlow-condensed-latin-900-normal.woff"),
    fontFile("barlow-condensed", "barlow-condensed-latin-800-normal.woff"),
    fontFile("barlow", "barlow-latin-400-normal.woff"),
    fontFile("barlow", "barlow-latin-600-normal.woff"),
    fontFile("martian-mono", "martian-mono-latin-400-normal.woff"),
  ]);

const kicker = {
  fontFamily: "Martian Mono",
  fontSize: 15,
  letterSpacing: "0.04em",
  textTransform: "uppercase",
} as const;

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: 24,
        background: yellow,
        color: ink,
        fontFamily: "Barlow",
      }}
    >
      <div
        style={{
          position: "relative",
          display: "flex",
          flex: 1,
          gap: 40,
          padding: "52px 48px 40px",
          borderLeft: `14px solid ${stone}`,
          backgroundColor: panel,
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      >
        <div
          style={{
            ...kicker,
            position: "absolute",
            top: 0,
            right: 48,
            padding: "7px 14px",
            background: ink,
            color: yellow,
          }}
        >
          p.1 · who
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={kicker}>Kent&apos;s workbook · design → build</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 18,
              fontFamily: "Barlow Condensed",
              fontSize: 132,
              fontWeight: 900,
              lineHeight: 0.8,
              textTransform: "uppercase",
            }}
          >
            <span>Kent</span>
            <span>Caparas</span>
          </div>
          <div
            style={{
              marginTop: 26,
              maxWidth: 620,
              fontFamily: "Barlow Condensed",
              fontSize: 34,
              fontWeight: 800,
              lineHeight: 1,
              textTransform: "uppercase",
            }}
          >
            {HEADLINE}
          </div>
          <div style={{ display: "flex", marginTop: 30 }}>
            <div
              style={{
                padding: "14px 24px",
                background: ink,
                color: yellow,
                fontFamily: "Barlow Condensed",
                fontSize: 28,
                fontWeight: 800,
                textTransform: "uppercase",
              }}
            >
              If you&apos;re hiring, let&apos;s talk →
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignSelf: "flex-start",
            width: 330,
            padding: 16,
            border: `3px solid ${ink}`,
            background: panel,
          }}
        >
          <div style={kicker}>Spec sheet</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 10,
              borderTop: `3px solid ${ink}`,
            }}
          >
            {SPEC_SHEET.map(({ label, value }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "10px 0",
                  borderBottom: `2px solid ${line}`,
                }}
              >
                <span
                  style={{
                    fontFamily: "Barlow",
                    fontSize: 16,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    color: "#4f5d57",
                  }}
                >
                  {label}
                </span>
                <span style={{ fontSize: 22, fontWeight: 600 }}>{value}</span>
              </div>
            ))}
          </div>
          <div style={{ ...kicker, marginTop: 14 }}>kcaparas.dev</div>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Barlow Condensed", data: condensedBlack, weight: 900 },
        { name: "Barlow Condensed", data: condensedHeavy, weight: 800 },
        { name: "Barlow", data: barlow, weight: 400 },
        { name: "Barlow", data: barlowBold, weight: 600 },
        { name: "Martian Mono", data: mono, weight: 400 },
      ],
    },
  );
}
