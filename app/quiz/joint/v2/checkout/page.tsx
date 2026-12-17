import type { Metadata } from "next";
import { FzCheckoutPageV2 } from "@/components/itch-quiz/FzCheckoutPageV2";

/* The itch oil checkout for the joint funnel. The plans page at /quiz/joint/v2/results/plans sends buyers here. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function JointCheckoutPage() {
  return <FzCheckoutPageV2 oil joint />;
}
