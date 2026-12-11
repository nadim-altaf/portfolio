import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #080b10 0%, #0d1522 100%)",
          borderRadius: "36px",
          border: "6px solid #00d4ff",
          fontSize: "84px",
          fontWeight: 900,
          fontFamily: "sans-serif",
        }}
      >
        <span style={{ color: "#00d4ff" }}>{siteConfig.logoInitials[0]}</span>
        <span style={{ color: "#f0b429" }}>{siteConfig.logoInitials[1]}</span>
      </div>
    ),
    { ...size }
  );
}
