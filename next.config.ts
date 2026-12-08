import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* v4 was removed; old links and ads land on the same step of v2. */
  redirects: async () => [{ source: "/quiz/itch/v4/:path*", destination: "/quiz/itch/v2/:path*", permanent: false }],
};

export default nextConfig;
