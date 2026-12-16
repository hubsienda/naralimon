import { ImageResponse } from "next/og";

export const alt = "Naralimon — Algo extraordinario está tomando forma · Coming soon";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: "72px 82px",
      background: "#fff8e9", color: "#252525", borderTop: "18px solid #adff29",
    }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 74, fontWeight: 900, letterSpacing: -3 }}>
        <span style={{ color: "#ffa800" }}>nara</span><span style={{ color: "#6fae00" }}>limon</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 1050 }}>
        <div style={{ fontSize: 64, lineHeight: 1.08, fontWeight: 850 }}>Algo extraordinario está tomando forma.</div>
        <div style={{ fontSize: 30, lineHeight: 1.25, fontWeight: 700 }}>Something extraordinary is taking shape.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 25, fontWeight: 750 }}>
        <span>MUY PRONTO · COMING SOON</span>
        <span>naralimon.com</span>
      </div>
    </div>,
    size,
  );
}
