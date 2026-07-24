import { ImageResponse } from "next/og";

export const alt = "Meetora — booking pages and calendar sync on your own server";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        backgroundColor: "#F5F8F8",
        backgroundImage:
          "linear-gradient(rgba(11,60,73,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(11,60,73,0.07) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            backgroundColor: "#0B3C49",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FF8A6B",
            fontSize: 28,
            fontWeight: 700,
          }}>
          M
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, fontWeight: 600, color: "#0B3C49" }}>Meetora</div>
          <div style={{ fontSize: 18, color: "rgba(7,42,51,0.65)" }}>A Webxela product</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 920 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 64,
            lineHeight: 1.05,
            fontWeight: 600,
            color: "#072A33",
            letterSpacing: "-0.04em",
          }}>
          <span>Booking pages and calendar sync&nbsp;</span>
          <span style={{ color: "#E8603F" }}>on your own server.</span>
        </div>
        <div style={{ fontSize: 28, color: "rgba(7,42,51,0.72)", maxWidth: 760 }}>
          People pick a free time from your link. The meeting lands in both calendars.
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", fontSize: 22 }}>
        <span style={{ color: "#0B3C49" }}>meetora.webxela.com</span>
        <span style={{ color: "rgba(7,42,51,0.55)" }}>webxela.com</span>
      </div>
    </div>,
    { ...size }
  );
}
