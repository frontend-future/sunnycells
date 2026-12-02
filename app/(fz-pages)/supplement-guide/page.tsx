import type { Metadata } from "next";
import { ScrollHint } from "@/components/fz-pages/ScrollHint";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Your pup's personalized supplement guide | Friday Zoomies" };

/* The facts below match the Supplement Facts panel and FAQ on the plans page (99.8% salmon oil,
   0.2% mixed tocopherols, EPA and DHA about 20% of the oil, 1 pump = 1 mL, 1 pump up to 40 lbs
   and 2 over). Change them there and here together. */
const SECTIONS = [
  {
    title: "What's included",
    body: <p>1 bottle of Pure Omega Salmon Oil, 6 fl oz (180 mL), with a pump.</p>,
  },
  {
    title: "How it works",
    body: (
      <p>
        Salmon oil is rich in the omega-3s EPA and DHA, which make up about 20% of the oil. They support a healthy inflammatory response and the skin barrier from the inside out, for a shinier coat and less shedding over time, plus daily support for joints and mind. Relief builds over the first 90 days.
      </p>
    ),
  },
  {
    title: "Full ingredients",
    body: (
      <>
        <p className={styles.sub}>Per serving: 1 pump (1 mL)</p>
        <ul className={styles.ingredients}>
          <li>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/quiz/fridayzoomies/plans/ing-omega3.webp" alt="" width={44} height={44} />
            <span>Salmon oil, 99.8% (EPA and DHA about 20% of the oil)</span>
          </li>
          <li>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/quiz/fridayzoomies/plans/ing-vitamin-e.webp" alt="" width={44} height={44} />
            <span>Mixed tocopherols, 0.2% (natural vitamin E that keeps the oil fresh)</span>
          </li>
        </ul>
        <p>Contains fish. No chicken, beef, corn, wheat or soy. Check with your vet first if your dog has a known fish allergy.</p>
      </>
    ),
  },
  {
    title: "Directions for use",
    body: (
      <>
        <p>Pump it over their food once a day, at mealtime. Give half for the first week, then the full amount. Use your dog&apos;s weight to follow the guidelines below.</p>
        <div className={styles.doses}>
          <div className={styles.dose}>
            <div className={styles.doseHead}>Up to 40 lbs</div>
            <div className={styles.doseBody}>1 pump daily (1 mL)</div>
          </div>
          <div className={styles.dose}>
            <div className={styles.doseHead}>Over 40 lbs</div>
            <div className={styles.doseBody}>2 pumps daily (2 mL)</div>
          </div>
        </div>
        <p>Check with your vet before giving more.</p>
      </>
    ),
  },
  {
    title: "Storage",
    body: <p>Keep it somewhere cool and dark with the pump closed. Not the windowsill. The fridge is fine, though the oil may thicken a little.</p>,
  },
];

export default function SupplementGuidePage() {
  return (
    <>
      <main className={styles.page}>
        <header className={styles.banner}>
          <div className={styles.bannerInner}>
            <div className={styles.bannerText}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.logo} src="/brand/fridayzoomies/logo-oneline.png" alt="Friday Zoomies" width={900} height={137} />
              <h1 className={styles.title}>Your pup&apos;s personalized supplement guide</h1>
              <p className={styles.bannerSub}>Everything you need to know about your dog&apos;s salmon oil.</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.bannerDog} src="/illustrations/supplement-guide-dog.png" alt="" width={525} height={700} />
          </div>
        </header>

        <section className={styles.product}>
          <h2 className={styles.productTitle}>Pure Omega Salmon Oil</h2>
          <p className={styles.productSub}>Built to support skin, coat, joints and mind with omega-3s from 100% natural salmon oil.</p>
          <div className={styles.grid}>
            <div className={styles.photo}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/quiz/fridayzoomies/oil-bottle.webp" alt="Friday Zoomies Salmon Oil, 6 fl oz" width={600} height={600} />
            </div>
            <div className={styles.details}>
              {SECTIONS.map((s) => (
                <details key={s.title} className={styles.item}>
                  <summary className={styles.summary}>
                    <span>{s.title}</span>
                    <span className={styles.toggle} aria-hidden="true" />
                  </summary>
                  <div className={styles.content}>{s.body}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ScrollHint />
    </>
  );
}
