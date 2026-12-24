import { ImageResponse } from "next/og";
import { PROFILE } from "./data/portfolio";

export const alt = "Biswadip Samadder — Software & Shopify Developer";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px 76px",
          background: "#F7F4EE",
          color: "#141413",
          fontFamily: "sans-serif",
          borderTop: "10px solid #164A3E",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.05em",
              color: "#141413",
            }}
          >
            BS
            <span style={{ color: "#164A3E" }}>.</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(22,74,62,0.28)",
              background: "#E6EFEA",
              color: "#164A3E",
              fontSize: 17,
              fontWeight: 600,
            }}
          >
            Open to Freelance &amp; Full-Time Roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.14em",
              color: "#5E5B54",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Software &amp; Shopify Developer · Kolkata, India
          </div>

          <div
            style={{
              fontSize: 80,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
              color: "#141413",
            }}
          >
            {PROFILE.name}
          </div>

          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#4B4842",
              maxWidth: 880,
            }}
          >
            Java, SQL, JavaScript &amp; Shopify Liquid — building clear,
            dependable web apps and high-craft storefronts.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 28,
            borderTop: "1px solid rgba(20,20,19,0.14)",
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {["~49% Less Manual Work", "95% Pages Optimized", "MCA ’27"].map(
              (label) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    padding: "9px 18px",
                    borderRadius: 999,
                    background: "#FFFFFF",
                    border: "1px solid rgba(20,20,19,0.12)",
                    color: "#2C2B28",
                    fontSize: 17,
                    fontWeight: 500,
                  }}
                >
                  {label}
                </div>
              )
            )}
          </div>

          <div style={{ fontSize: 19, color: "#164A3E", fontWeight: 600 }}>
            biswadip-portfolio.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
