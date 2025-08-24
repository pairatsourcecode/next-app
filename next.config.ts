import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  compilerOptions: {
    baseUrl: "src/",
  },
  paths: {
    "@/styles/*": ["styles/*"],
    "@/components/*": ["components/*"],
  },
};

export default nextConfig;
