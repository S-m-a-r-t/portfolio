import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker Desktop may miss file events from the Windows bind mount.
  watchOptions: process.env.DOCKER_DEV_POLLING === "true"
    ? { pollIntervalMs: 1000 }
    : undefined,
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
