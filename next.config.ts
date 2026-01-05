import type { NextConfig } from "next";
import withPWAInit from "next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

const nextConfig: NextConfig = {
  /* config options here */
  // Explicitly set empty turbopack config to silence error if plugins are adding webpack config
  // However, next-pwa uses webpack. So we should probably force webpack or see if next-pwa works with turbopack (unlikely yet).
  // Or we can try to disable PWA in dev or test env more aggressively.
  // The error says "This build is using Turbopack...".
  // We can try to run with --webpack flag for dev if we want to support PWA plugin which relies on webpack.
  // Or we can just disable PWA logic for now if we want Turbopack.
};

// Next 16 enables Turbopack by default for dev.
// `next-pwa` likely injects webpack config.
// We should probably just tell Next to use webpack if we want PWA support via this plugin, OR
// Since the error suggests "silence this error by passing --turbopack or --webpack flag explicitly",
// we can update package.json dev script.
// But wait, the error is from `npm run dev` in playwright config.

export default withPWA(nextConfig);
