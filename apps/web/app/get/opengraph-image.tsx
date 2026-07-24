import { ImageResponse } from "next/og";

export const alt = "Get Meetora — hosted by Webxela, or run it yourself";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function GetOpenGraphImage() {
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
          backgroundColor: "#0B3C49",
          color: "white",
        }}>
        <div style={{ fontSize: 24, color: "#FF8A6B", marginBottom: 24 }}>Meetora · Webxela</div>
        <div
          style={{
            fontSize: 64,
            lineHeight: 1.08,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            maxWidth: 920,
          }}>
          Hosted by Webxela, or run it yourself.
        </div>
        <div style={{ fontSize: 26, color: "rgba(255,255,255,0.72)", marginTop: 24, maxWidth: 720 }}>
          Live at meetora.webxela.com. MIT licensed. No licence key.
        </div>
      </div>
    ),
    { ...size }
  );
}
