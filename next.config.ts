import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages depend on the signed-in user, so they render per request (no cacheComponents).
  images: {
    // Product images served by Supabase Storage.
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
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
