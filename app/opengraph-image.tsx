import { ImageResponse } from "next/og";

export const alt = "Muhammad Farhan — Senior Backend Engineer · Manchester, UK";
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
          justifyContent: "center",
          padding: "80px 96px",
          backgroundColor: "#030712",
          backgroundImage:
            "radial-gradient(ellipse 70% 55% at 50% -10%, rgba(67,56,202,0.35), transparent 65%), radial-gradient(ellipse 45% 40% at 90% 110%, rgba(8,145,178,0.25), transparent 65%)",
          color: "#e7ecf6",
          fontFamily: "sans-serif",
        }}
      >
        {/* logo tile: terminal prompt on brand gradient */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 88,
            borderRadius: 20,
            backgroundImage: "linear-gradient(135deg, #6366F1, #4F8DF9, #22D3EE)",
            fontSize: 44,
            fontWeight: 700,
            color: "#F8FAFF",
            marginBottom: 44,
          }}
        >
          {">_"}
        </div>

        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>
          Muhammad Farhan
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 18,
            fontSize: 38,
            color: "#a3aec7",
          }}
        >
          Senior Backend Engineer · 7+ years · Manchester, UK
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginTop: 52,
            fontSize: 28,
          }}
        >
          <div style={{ display: "flex", color: "#22d3ee" }}>muhammadfarhan.work</div>
          <div style={{ display: "flex", color: "#49526b" }}>—</div>
          <div style={{ display: "flex", color: "#a3aec7" }}>
            Python · FastAPI · PostgreSQL · AWS
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
