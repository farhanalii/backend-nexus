import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a self-contained server bundle so the Docker runtime stage
  // only needs .next/standalone — no node_modules install in the image.
  output: "standalone",
  devIndicators: false,
};

export default nextConfig;
