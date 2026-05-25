import { ImageResponse } from "next/og";

import { SITE } from "@/lib/constants";

export const runtime = "edge";
export const alt = SITE.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #001428 0%, #002046 55%, #1b365d 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 900 }}>
          <p
            style={{
              fontSize: 22,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#d4a84a",
              margin: 0,
            }}
          >
            {SITE.legalName}
          </p>
          <h1
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.1,
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Accelerating Infrastructure.
            <br />
            Empowering Communities.
          </h1>
          <p style={{ fontSize: 26, lineHeight: 1.45, color: "rgba(255,255,255,0.82)", margin: 0 }}>
            Community development & infrastructure acceleration across the USA & Africa.
          </p>
        </div>
        <p style={{ fontSize: 20, color: "rgba(255,255,255,0.55)", margin: 0 }}>noventisholdingsltd.com</p>
      </div>
    ),
    { ...size },
  );
}
