import type { Metadata } from "next";
import { FzCheckoutPageV2 } from "@/components/itch-quiz/FzCheckoutPageV2";

/* Standalone checkout for /products/itch/v1: ?plan=p1 (1 bottle) or p3 (3 bottles). Anything else is p1.
   Same checkout as /quiz/itch/v3/checkout, outside the quiz. */
export const metadata: Metadata = { title: "Checkout | Friday Zoomies", robots: { index: false, follow: false } };

export default async function CheckoutItchV1({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  return <FzCheckoutPageV2 oil plan={plan === "p3" ? "p3" : "p1"} />;
}
