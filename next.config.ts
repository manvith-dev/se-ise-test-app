import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  serverExternalPackages: [
    "@tweaktags/next",
    "@tweaktags/server",
    "@tweaktags/db-mongodb",
    "mongodb",
  ],
  outputFileTracingIncludes: {
    "/api/tweaktags": [
      "./node_modules/@tweaktags/db-mongodb/**/*",
      "./node_modules/mongodb/**/*",
      "./node_modules/bson/**/*",
      "./node_modules/@mongodb-js/**/*",
      "./node_modules/mongodb-connection-string-url/**/*",
    ],
  },
  experimental: {
    agentFeedback: true,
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
