import type { NextConfig } from "next";
import { siteBasePath } from "./src/lib/site";

const nextConfig: NextConfig = {
  output: "export",
  basePath: siteBasePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
