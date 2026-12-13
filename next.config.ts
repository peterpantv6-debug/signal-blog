import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keystatic's GitHub sign-in sends you to 127.0.0.1 in development.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
