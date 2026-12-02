import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Only local images are served; the Pixabay API is used by scripts/fetch-images.mjs, never at runtime.
    localPatterns: [{ pathname: "/images/**" }],
    qualities: [70, 78],
    // WebP only: AVIF is a little smaller but far slower to encode on first request,
    // which hurts on modest hosting. WebP is supported by every current browser.
    formats: ["image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
