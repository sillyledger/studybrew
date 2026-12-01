// Share images (Open Graph and Twitter cards), drawn with next/og.
//
// Every share image uses the same frame: the site's dark background, the
// Study Brew logo and name at the top, and one big line of text. Text is a
// single colour. DM Sans is read from assets/fonts (static instances of the
// variable font, OFL), so nothing is fetched from Google.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const BACKGROUND = "#161618";
const TEXT = "#e8e8e8";

const fromRoot = (...parts: string[]) => join(process.cwd(), ...parts);

async function fonts() {
  const [bold, medium] = await Promise.all([
    readFile(fromRoot("assets/fonts/DMSans-Bold.ttf")),
    readFile(fromRoot("assets/fonts/DMSans-Medium.ttf")),
  ]);
  return [
    { name: "DM Sans", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "DM Sans", data: medium, weight: 500 as const, style: "normal" as const },
  ];
}

/** A file from public/ as a data URL, for <img> in the image. */
export async function publicImage(path: string): Promise<string | null> {
  try {
    const svg = await readFile(fromRoot("public", path));
    return `data:image/svg+xml;base64,${svg.toString("base64")}`;
  } catch {
    return null;
  }
}

/** public/studybrew-logo.svg as a data URL, without its "SB" text: the
    renderer has no font for SVG text, so <Logo> sets it in DM Sans instead. */
async function logoImage(): Promise<string> {
  const svg = (await readFile(fromRoot("public/studybrew-logo.svg"), "utf8")).replace(/<text[\s\S]*?<\/text>/, "");
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** The Study Brew logo (120x120 artboard scaled to `size`). */
function Logo({ src, size }: { src: string; size: number }) {
  const s = size / 120;
  return (
    <div style={{ position: "relative", display: "flex", width: size, height: size }}>
      <img src={src} width={size} height={size} alt="" />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 74 * s,
          width: 62 * s,
          display: "flex",
          justifyContent: "center",
          fontSize: 24 * s,
          fontWeight: 700,
          color: "#F4F1E8",
          opacity: 0.4,
        }}
      >
        SB
      </div>
    </div>
  );
}

/** Text size that keeps long titles on about three lines. */
function headlineSize(text: string, hasArt: boolean) {
  const n = text.length;
  if (hasArt) return n > 40 ? 64 : n > 24 ? 76 : 92;
  return n > 70 ? 66 : n > 45 ? 78 : 92;
}

export async function ogImage({
  headline,
  kicker,
  art,
}: {
  /** The big line. */
  headline: string;
  /** A short line above it (show name, role). Same colour, smaller and lighter. */
  kicker?: string;
  /** An avatar on the right (data URL). */
  art?: string | null;
}) {
  const [fontData, logo] = await Promise.all([fonts(), logoImage()]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: BACKGROUND,
          color: TEXT,
          fontFamily: "DM Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Logo src={logo} size={64} />
          <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-0.02em" }}>Study Brew</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 22 }}>
            {kicker && <div style={{ fontSize: 34, fontWeight: 500 }}>{kicker}</div>}
            <div
              style={{
                fontSize: headlineSize(headline, Boolean(art)),
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: "-0.035em",
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {headline}
            </div>
          </div>
          {art && <img src={art} width={300} height={300} alt="" />}
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fontData }
  );
}
