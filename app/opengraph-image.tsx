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
          padding: "68px 76px",
          background:
            "radial-gradient(circle at 85% 20%, rgba(129,140,248,0.28), transparent 45%), radial-gradient(circle at 12% 10%, rgba(34,211,238,0.24), transparent 42%), #06080d",
          color: "#f4f7fb",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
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
              fontWeight: 800,
              letterSpacing: "-0.05em",
            }}
          >
            BS
            <span style={{ color: "#22d3ee" }}>.</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(52,211,153,0.35)",
              background: "rgba(52,211,153,0.12)",
              color: "#a7f3d0",
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            Open to Freelance &amp; Full-Time Roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 20,
              letterSpacing: "0.14em",
              color: "#22d3ee",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Software &amp; Shopify Developer · Kolkata, India
          </div>

          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.03,
              letterSpacing: "-0.04em",
              color: "#f8fafc",
            }}
          >
            {PROFILE.name}
          </div>

          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#94a3b8",
              maxWidth: 880,
            }}
          >
            Java, SQL, JavaScript &amp; Shopify Liquid — building clean,
            responsive web apps and high-craft storefronts.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 28,
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            {["~49% Less Manual Work", "95% Pages Optimized", "MCA ’27"].map(
              (label) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    padding: "8px 16px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "#e2e8f0",
                    fontSize: 18,
                  }}
                >
                  {label}
                </div>
              )
            )}
          </div>

          <div style={{ fontSize: 20, color: "#67e8f9", fontWeight: 600 }}>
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
