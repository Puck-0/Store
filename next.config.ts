import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages depend on the signed-in user, so they render per request (no cacheComponents).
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
