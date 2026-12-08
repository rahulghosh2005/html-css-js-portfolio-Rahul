import type { NextConfig } from "next";

// GitHub Pages serves this repo at /<repo-name>/. The deploy workflow sets
// NEXT_PUBLIC_BASE_PATH; locally it is empty so `npm run dev` works at "/".
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
