import { ImageResponse } from "next/og";

export const alt = "Meetora privacy notice";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function PrivacyOpenGraphImage() {
  return new ImageResponse(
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
          maxWidth: 900,
        }}>
        Privacy notice
      </div>
      <div style={{ fontSize: 26, color: "rgba(255,255,255,0.72)", marginTop: 24, maxWidth: 720 }}>
        How this hosted instance uses personal data, under India DPDP Act 2023 and DPDP Rules 2025.
      </div>
    </div>,
    { ...size }
  );
}
