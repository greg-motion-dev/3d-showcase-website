import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nova Book — 3D Product Showcase",
    short_name: "Nova Showcase",
    description:
      "Portfolio demo of a scroll-driven 3D product page for a fictional laptop.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
