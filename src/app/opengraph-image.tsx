import { ImageResponse } from "next/og";
import { NovaStar } from "@/components/NovaStarImage";

export const alt = "Nova Book — 3D product showcase (portfolio demo, fictional brand)";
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
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          color: "white",
          background:
            "radial-gradient(circle at 25% 80%, #1c2f6b 0%, transparent 55%), radial-gradient(circle at 75% 85%, #5b2a63 0%, transparent 55%), #07070f",
        }}
      >
        <NovaStar size={140} />
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
          Nova Book
        </div>
        <div style={{ fontSize: 32, color: "#a1a1aa" }}>
          3D product showcase · portfolio demo · fictional brand
        </div>
      </div>
    ),
    size,
  );
}
