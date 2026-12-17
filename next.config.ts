import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/jdawginator", destination: "/writing/posttraining-an-ai-dj", permanent: true },
      { source: "/writing/jdawginator", destination: "/writing/posttraining-an-ai-dj", permanent: true },
    ]
  },
};

export default nextConfig;
