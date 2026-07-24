import { ImageResponse } from "next/og";

export const alt = "Meetora compared with hosted booking tools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function CompareOpenGraphImage() {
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
          backgroundColor: "#F5F8F8",
          color: "#072A33",
        }}>
        <div style={{ fontSize: 24, color: "#E8603F", marginBottom: 24 }}>Meetora · Compare</div>
        <div
          style={{
            fontSize: 60,
            lineHeight: 1.08,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            maxWidth: 940,
          }}>
          Booking pages on your server, next to hosted tools.
        </div>
        <div style={{ fontSize: 24, color: "rgba(7,42,51,0.65)", marginTop: 24, maxWidth: 720 }}>
          Calendars you connect. Team scheduling. MIT if you self-host.
        </div>
      </div>
    ),
    { ...size }
  );
}
