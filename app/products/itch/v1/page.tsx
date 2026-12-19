import type { Metadata } from "next";
import { ItchPdpV1 } from "@/components/itch-pdp/ItchPdpV1";

/* A clone of a competitor's long-form product page, rebuilt with our oil, logo and photos. */
export const metadata: Metadata = {
  title: "TriPure\u2122 Omega-3 Oil | Friday Zoomies",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ItchPdpV1 />;
}
