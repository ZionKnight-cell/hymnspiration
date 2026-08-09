import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev-mode indicator overlaps the fixed bottom navigation on phone-sized
  // viewports and swallows taps on the first tab.
  devIndicators: false,
};

export default nextConfig;
