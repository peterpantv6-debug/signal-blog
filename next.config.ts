import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keystatic's GitHub sign-in sends you to 127.0.0.1 in development.
  allowedDevOrigins: ["127.0.0.1"],
  // Pages read content/posts when they rebuild on Vercel (hourly, for scheduled posts),
  // so ship the post files with every server function.
  outputFileTracingIncludes: { "/*": ["./content/posts/**/*"] },
};

export default nextConfig;
