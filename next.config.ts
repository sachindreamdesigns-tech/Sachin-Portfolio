import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82],
  },
  // Old links keep working: V2 case studies lived at /projects/<slug>, sections at their own paths.
  async redirects() {
    return [
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/about", destination: "/#chronology", permanent: true },
      { source: "/experience", destination: "/#chronology", permanent: true },
      { source: "/education", destination: "/#chronology", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/lab", destination: "/#lab", permanent: true },
      { source: "/builder/:path*", destination: "/", permanent: true },
      { source: "/builder", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
