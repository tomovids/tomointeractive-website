import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only — no Node server. Everything is
  // pre-rendered to /out at build time.
  output: "export",
  // next/image optimisation needs a server; unoptimized keeps <Image> usable.
  images: { unoptimized: true },
  // Emits /about/index.html rather than /about.html, which static hosts prefer.
  trailingSlash: true,
};

export default nextConfig;
