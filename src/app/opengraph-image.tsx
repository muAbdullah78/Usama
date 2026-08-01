import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — CUST student transport, trips & rentals`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// A real PNG share card, generated at build/request time — renders in
// WhatsApp, Facebook, Twitter and Google. No image file to maintain.
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #0b1a3f 0%, #122350 55%, #060f28 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 92,
              height: 104,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 18,
              border: "3px solid #d4a017",
              background: "rgba(255,255,255,0.04)",
              color: "#e2b840",
              fontSize: 40,
              fontWeight: 800,
              letterSpacing: 2,
            }}
          >
            UTS
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, fontWeight: 800 }}>
              Usama Transport Solution
            </span>
            <span
              style={{
                fontSize: 20,
                color: "#9fb0d9",
                letterSpacing: 4,
                textTransform: "uppercase",
              }}
            >
              UTS · Islamabad &amp; Rawalpindi
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span
            style={{
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.05,
              maxWidth: 900,
            }}
          >
            The trusted transport partner for CUST students.
          </span>
          <span style={{ fontSize: 28, color: "#c7d2ec", maxWidth: 940 }}>
            University pick &amp; drop · Semester trips to the north · Premium
            rentals
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 24,
            color: "#e2b840",
            fontWeight: 700,
          }}
        >
          <span
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(212,160,23,0.14)",
              border: "1px solid rgba(212,160,23,0.4)",
            }}
          >
            Safe · Reliable · On-time
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
