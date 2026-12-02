import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Link-preview images (Open Graph), generated at build time for the static
// export. They use the Geist font bundled with next/og, which covers every
// character in the site's titles, so no font is downloaded during the build.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const iconData = readFile(join(process.cwd(), "app/icon.svg"), "base64");

const colors = {
  background: "#111a24",
  panel: "#17222c",
  line: "#2c3740",
  text: "#f1ebdf",
  muted: "#aab2b6",
  gold: "#d0b27b",
  goldDim: "#ae9873",
};

// Long titles step down in size so that they wrap to at most three lines.
const titleSize = (title: string) =>
  title.length > 70 ? 52 : title.length > 44 ? 62 : title.length > 26 ? 72 : 84;

export async function ogImage({
  kind,
  title,
  detail,
}: {
  kind: string;
  title: string;
  detail?: string;
}) {
  const icon = `data:image/svg+xml;base64,${await iconData}`;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: colors.background,
        color: colors.text,
        padding: "60px 72px 52px",
        borderLeft: `14px solid ${colors.gold}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser */}
        <img src={icon} width={56} height={56} alt="" />
        <div
          style={{
            fontSize: 24,
            letterSpacing: 6,
            color: colors.gold,
          }}
        >
          WAR TACTICS ACADEMY
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 24,
            letterSpacing: 4,
            color: colors.goldDim,
            textTransform: "uppercase",
            marginBottom: 22,
          }}
        >
          {kind}
        </div>
        <div
          style={{
            fontSize: titleSize(title),
            lineHeight: 1.12,
            maxWidth: 1030,
          }}
        >
          {title}
        </div>
        {detail && (
          <div
            style={{
              fontSize: 30,
              color: colors.muted,
              marginTop: 22,
              maxWidth: 1030,
            }}
          >
            {detail}
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: `2px solid ${colors.line}`,
          paddingTop: 22,
          fontSize: 22,
          color: colors.muted,
        }}
      >
        <span>Learn from history. Think like a general.</span>
        <span style={{ color: colors.gold }}>
          Source-backed studies · Decision exercises
        </span>
      </div>
    </div>,
    { ...ogSize },
  );
}
