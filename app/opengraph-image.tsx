import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

/* Noir social card, generated at build time. */
export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
          padding: 90,
          background: "#000000",
        }}
      >
        <div
          style={{
            width: 72,
            height: 8,
            background: "#A50F05",
            borderRadius: 999,
          }}
        />
        <div
          style={{
            fontSize: 92,
            lineHeight: 1,
            color: "#F7F3F2",
            fontFamily: "Georgia, serif",
          }}
        >
          {site.name}
        </div>
        <div style={{ fontSize: 34, color: "#F7F3F2" }}>{site.tagline}</div>
      </div>
    ),
    { ...size }
  );
}
