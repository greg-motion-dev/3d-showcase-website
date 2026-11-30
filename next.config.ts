import type { NextConfig } from "next";

// Static media is cached for a year. When you replace a file, give it a
// new name (e.g. game.720p.mp4 -> game.720p.v2.mp4) so browsers fetch it.
const immutable = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/videos/:path*", headers: immutable },
      { source: "/models/:path*", headers: immutable },
      { source: "/images/:path*", headers: immutable },
    ];
  },
};

export default nextConfig;
