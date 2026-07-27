import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Prerendered to a static PNG at build time — no server runtime.
// This is the card Facebook/Instagram/WhatsApp render when the URL is shared,
// which is the campaign's main distribution path (docs/05-seo-analytics.md).
export const alt = "The Turd Herd — Orlando pet waste removal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // Inlined as a data URI — ImageResponse can't resolve relative URLs at build.
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 64,
        padding: "0 80px",
        background: "linear-gradient(135deg, #f4f9f5 0%, #ffffff 62%)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#2e7d46",
          }}
        >
          Pet waste removal · Orlando, FL
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.03,
            letterSpacing: -2,
            color: "#0f2417",
          }}
        >
          Never Scoop Dog Poop Again.
        </div>

        <div style={{ marginTop: 24, fontSize: 29, color: "#48604f" }}>
          Eco-friendly yard &amp; pet sanitation. Video-verified every visit.
        </div>

        <div
          style={{
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            alignSelf: "flex-start",
            padding: "18px 34px",
            borderRadius: 14,
            background: "#ff7a1a",
            color: "#221200",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          Claim $10 Trial Sweep
        </div>
      </div>

      <img src={logoSrc} alt="" width={372} height={371} />
    </div>,
    size,
  );
}
