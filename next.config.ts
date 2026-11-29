import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Self-contained server (server.js + only the files it needs) for GO54 Node hosting.
  output: "standalone",
  // Never ship local test data, secrets or docs inside the server bundle.
  outputFileTracingExcludes: { "*": ["data/**", ".env", ".env.*", "*.md", "src/seed/**"] },
  // Hide the Next.js dev badge — it sat on top of the "Exit this page" button (dev only).
  devIndicators: false,
  images: {
    // Uploaded media is served by Payload from /api/media/file/...
    localPatterns: [{ pathname: "/api/media/file/**" }, { pathname: "/**" }],
  },
  turbopack: {
    root: path.resolve(dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
