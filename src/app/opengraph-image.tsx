// file: src/app/opengraph-image.tsx
// Static OG card: charcoal field, ivory wordmark, gold hairline.
// ImageResponse with system fonts — no external fetch at build time.

import { ImageResponse } from "next/og";

export const alt = "NEHA ARORA — The Atelier";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#25231F",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            width: 72,
            height: 1,
            background: "#AD9470",
          }}
        />
        <div
          style={{
            fontSize: 84,
            color: "#F5F1E9",
            letterSpacing: "0.34em",
            fontFamily: "Georgia, serif",
            fontWeight: 300,
          }}
        >
          NEHA ARORA
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#AD9470",
            letterSpacing: "0.42em",
            fontFamily: "Helvetica, Arial, sans-serif",
            textTransform: "uppercase",
          }}
        >
          The Atelier
        </div>
      </div>
    ),
    { ...size },
  );
}