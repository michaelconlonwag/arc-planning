import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds a plain static copy, used only for preview links.
// Normal builds (and Vercel) run as a full app.
const nextConfig: NextConfig = process.env.STATIC_EXPORT
  ? { output: "export", trailingSlash: true }
  : {};

export default nextConfig;
