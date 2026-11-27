import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Prasanth Kathi — Software & AI Engineer";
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
          padding: "64px",
          backgroundColor: "#F4F1EA",
          color: "#181816",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #DCD5C7",
            paddingBottom: "24px",
            fontSize: "22px",
            fontFamily: "monospace",
            color: "#2B4C3F",
          }}
        >
          <span>PRASANTH KATHI</span>
          <span>SOFTWARE &amp; AI ENGINEER</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "76px", lineHeight: 1.05, fontWeight: 400 }}>
            Building{" "}
            <span style={{ color: "#C85A32", fontStyle: "italic" }}>intelligent</span>{" "}
            products that actually ship.
          </div>
          <div
            style={{
              fontSize: "26px",
              fontFamily: "sans-serif",
              color: "#5C5952",
            }}
          >
            TypeScript · Python · React · FastAPI · LLM Workflows · WhatsApp Cloud API
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            fontFamily: "monospace",
            color: "#8C877C",
          }}
        >
          <span>prasanthkathi05@gmail.com</span>
          <span>Andhra Pradesh, India</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
