// Touch icon (Next.js file convention name; the image is the Nova mark).
import { ImageResponse } from "next/og";
import { NovaStar } from "@/components/NovaStarImage";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function TouchIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0b12",
        }}
      >
        <NovaStar size={132} />
      </div>
    ),
    size,
  );
}
