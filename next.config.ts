import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* v4 was removed; old links and ads land on the same step of v2. */
  /* Nothing on this site is indexed: every route, asset and API response carries noindex. */
  /* No robots.txt Disallow on purpose: crawlers must be able to fetch a page to see the header. */
  headers: async () => [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] }],
  redirects: async () => [{ source: "/quiz/itch/v4/:path*", destination: "/quiz/itch/v2/:path*", permanent: false }],
};

export default nextConfig;
