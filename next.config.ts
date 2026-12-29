import type { NextConfig } from "next";
import { photos } from "./src/lib/site-photos";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: Object.values(photos).map((src) => new URL(src)),
  },
};

export default nextConfig;
