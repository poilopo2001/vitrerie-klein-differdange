import type { NextConfig } from "next";
import path from "node:path";

const projectRoot = __dirname;

const nextConfig: NextConfig = {
  // Pin the workspace root to this project so Next.js doesn't pick up
  // an unrelated lockfile that happens to live higher in the tree
  // (e.g. C:\Users\sebas\package-lock.json).
  turbopack: {
    root: path.resolve(projectRoot),
  },
};

export default nextConfig;
