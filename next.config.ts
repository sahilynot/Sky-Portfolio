import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  // Allow the project-card widths we actually ship (1240x800 Zoom Out capture).
  images: {
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1240],
  },
  // Apply the reel's indexing rules to its pages and public artwork.
  headers() {
    return [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
  },
  redirects() {
    return [
      { source: "/portfolio", destination: "/", permanent: true },
      // The CV is a standalone static page kept verbatim from the old site.
      { source: "/resume", destination: "/resume/index.html", permanent: false },
    ];
  },
};

export default config;
