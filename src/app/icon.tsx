import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080b10",
          borderRadius: "8px",
          border: "2px solid #00d4ff",
          fontSize: "15px",
          fontWeight: 800,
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
