import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Rahul Saini — Full-Stack Developer & AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F5F0",
          color: "#141413",
          padding: "72px 84px",
          border: "1px solid #DAD6CA",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#66645E",
          }}
        >
          <span>Patiala, Punjab · TIET &apos;27</span>
          <span>Portfolio</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 108, lineHeight: 0.95, letterSpacing: "-0.03em" }}>
            Rahul Saini
          </div>
          <div style={{ fontSize: 34, color: "#474642", fontStyle: "italic" }}>
            Building intelligent software for the real world.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #DAD6CA",
            paddingTop: 24,
            fontSize: 18,
            color: "#66645E",
          }}
        >
          <span>Full-Stack Developer · AI Engineer</span>
          <span>rsaini1_be23@thapar.edu</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
