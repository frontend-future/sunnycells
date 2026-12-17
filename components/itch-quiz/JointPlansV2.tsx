"use client";

import { JointCompareTable } from "@/components/itch-quiz/JointAdvertorial";
import { PlansScreen } from "@/components/quiz/PlansScreen";
import Image from "next/image";
import { RATING } from "@/lib/products/dog-itch";
import styles from "@/app/quiz/itch/theme.module.css";
import { JointPdpV2 } from "@/components/itch-quiz/JointPdpV2";
import { FZ_PLANS_CONTENT_V2 } from "@/lib/quiz/jointOfferV2";
import { itchFridayZoomiesQuiz } from "@/lib/quiz/itchFridayZoomies";
import { FIRST, OIL_NAME } from "@/lib/quiz/fzOrder";
import { OIL_SAVE_PCT } from "@/lib/quiz/fzPlans";
import { pumpsPerDay } from "@/lib/quiz/itchAssessment";
import { readAnswers, useAnswers } from "@/lib/quiz/store";
import { trackMetaEvent } from "@/lib/meta";
import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react"; // checkout split test, see below
// import posthog from "posthog-js"; // checkout split test, see below

/* The two step checkout won the checkout split test and is now the checkout for everyone. It is a plain
   constant, so nothing waits on PostHog before the buy button knows where to go. The old checkout
   is still at /quiz/itch/checkout. */
const DESTINATION = "/quiz/itch/v2/checkout/oil";
// const CONTROL_CHECKOUT = "/quiz/itch/checkout";

/* Lifted off the page with a blue glow and a hard lower edge, and a bigger label that
   scales with the viewport so it stays on one line down to a 320px phone. */
const HERO_CTA: React.CSSProperties = {
  fontSize: "clamp(16px, 5.2vw, 24px)",
  letterSpacing: "0.01em",
  whiteSpace: "nowrap",
  minHeight: 64,
  boxShadow: "0 12px 28px rgba(47, 95, 208, 0.45), 0 4px 0 var(--cobalt-press)",
};

/* Fires on the real buy button, the one in the product block, never on the buttons that only
   scroll to it. The purchase itself is reported from the thank you page. */
const trackCheckout = () =>
  trackMetaEvent(
    "InitiateCheckout",
    { currency: "USD", value: FIRST, content_ids: ["pure-omega-salmon-oil"], content_type: "product", content_name: OIL_NAME },
    { email: readAnswers(itchFridayZoomiesQuiz.id).email },
  );

export function JointPlansV2() {
  const router = useRouter();
  const destination = DESTINATION;
  const { answers } = useAnswers(itchFridayZoomiesQuiz.id);
  const pumps = pumpsPerDay(answers) === 2 ? "Two easy pumps per day target" : "One easy pump per day targets";
  const content = {
    ...FZ_PLANS_CONTENT_V2,
    howItWorks: FZ_PLANS_CONTENT_V2.howItWorks.map((h) => ({ ...h, body: h.body.replace("{pumps}", pumps) })),
  };
  /* The checkout split test, kept for the next one. PostHog flag "checkout-split": variant "two-step" went
     to the v2 checkout, everyone else stayed on the control. Reading the flag when the plans page shows is
     what PostHog counts as the person entering the test. To run a test again, restore the imports above,
     make destination state starting at the control and uncomment this.

  const [destination, setDestination] = useState(CONTROL_CHECKOUT);
  useEffect(() => {
    try {
      return posthog.onFeatureFlags(() => {
        if (posthog.getFeatureFlag("checkout-split") === "two-step") setDestination(DESTINATION);
      });
    } catch {
      // PostHog is off here (no key): control checkout.
    }
  }, []);
  */
  const startCheckout = () => {
    trackCheckout();
    router.push(destination);
  };
  return (
    <PlansScreen
      content={content}
      destinationHref={destination}
      planCtaLabel="Try now"
      heroTitleClassName={`${styles.sentence} ${styles.heroTitle} ${styles.jointTitle}`}
      heroCtaLabel={`Save ${OIL_SAVE_PCT}% + Free Shipping`}
      heroCtaStyle={HERO_CTA}
      stickyBuyButton
      plansSection={<JointPdpV2 key="pdp" onStart={startCheckout} />}
      comparisonSection={
        <section key="compare" style={{ background: "var(--surface-sunk)", padding: "var(--space-16) var(--page-gutter-mobile)" }}>
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            <h2 style={{ margin: "0 0 var(--space-6)", textAlign: "center", fontFamily: "var(--font-display)", fontSize: "clamp(var(--size-h4), 5.4vw, var(--size-h2))", fontWeight: 900, lineHeight: "var(--leading-snug)" }}>
              Friday Zoomies vs most joint chews
            </h2>
            <JointCompareTable />
          </div>
        </section>
      }
      heroMedia={
        <div key="hero-photo" className={styles.heroMedia}>
          <Image
            src="/quiz/fridayzoomies/hero-oil.webp"
            alt="A fluffy white Great Pyrenees lying in the grass next to a bottle of Pure Omega Salmon Oil"
            width={1000}
            height={1000}
            priority
            sizes="(min-width: 960px) 520px, 92vw"
            style={{ width: "100%", height: "auto", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: "var(--radius-card)", alignSelf: "start" }}
          />
          <div className={styles.heroRating}>
            <span className={styles.heroStars} aria-hidden="true">★★★★★</span>
            <span><strong>{RATING.score} stars</strong> · {RATING.count} reviews</span>
          </div>
        </div>
      }
    />
  );
}
