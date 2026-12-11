import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.seo.roleTitle}`;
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #080b10 0%, #0d1522 60%, #0a1f33 100%)",
          color: "#e6edf3",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "rgba(0, 212, 255, 0.12)",
              border: "2px solid #00d4ff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#00d4ff",
            }}
          >
            {siteConfig.logoInitials}
          </div>
          <span
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#f0b429",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </span>
        </div>

        <div
          style={{
            fontSize: "76px",
            fontWeight: 900,
            lineHeight: 1.05,
            marginBottom: "18px",
            color: "#ffffff",
          }}
        >
          {siteConfig.name}
        </div>

        <div
          style={{
            fontSize: "38px",
            fontWeight: 700,
            color: "#00d4ff",
            marginBottom: "28px",
          }}
        >
          {siteConfig.seo.roleTitle}
        </div>

        <div
          style={{
            fontSize: "24px",
            color: "#8b949e",
            maxWidth: "850px",
            lineHeight: 1.4,
          }}
        >
          Generative AI · Large Language Models · Agentic Systems · FastAPI
        </div>
      </div>
    ),
    { ...size }
  );
}
