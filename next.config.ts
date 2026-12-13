import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* v4 was removed; old links and ads land on the same step of v2. */
  /* The supplier RFQ page stays out of search: the page's own meta tag, plus this header. */
  headers: async () => [{ source: "/rfq", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }],
  redirects: async () => [{ source: "/quiz/itch/v4/:path*", destination: "/quiz/itch/v2/:path*", permanent: false }],
};

export default nextConfig;
