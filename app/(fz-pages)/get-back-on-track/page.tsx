import type { Metadata } from "next";
import { ScrollHint } from "@/components/fz-pages/ScrollHint";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Let's get back on track | Friday Zoomies",
};

const SUPPORT_EMAIL = "support@fridayzoomies.com";

const TIPS = [
  {
    n: 1,
    title: "Build a daily habit",
    body: "Don't make it a standalone task. Pair it with something already in the routine: breakfast or dinner. Serve it at mealtime, every day.",
  },
  {
    n: 2,
    title: "Pour it over their food",
    body: "Pump the oil over their regular food at mealtime and let it soak in. Use the pump amount for their weight on the label.",
  },
  {
    n: 3,
    title: "For the fussy ones",
    body: "Stir it into their food so it blends in, or start with a smaller amount and build up to the full amount over a few days.",
  },
];

/* Four-point sparkle pair used as a section divider. */
function Sparkles() {
  const star =
    "M12 1 C12.8 8 16 11.2 23 12 C16 12.8 12.8 16 12 23 C11.2 16 8 12.8 1 12 C8 11.2 11.2 8 12 1 Z";
  return (
    <svg
      className={styles.sparkles}
      viewBox="0 0 72 64"
      width="72"
      height="64"
      aria-hidden="true"
    >
      <path
        d={star}
        transform="translate(2 2) scale(1.9)"
        fill="#FFC845"
        stroke="#14213D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d={star}
        transform="translate(40 30) scale(1.2)"
        fill="#FFC845"
        stroke="#14213D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function GetBackOnTrackPage() {
  return (
    <>
      <main className={styles.page}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.logo}
          src="/brand/fridayzoomies/logo-oneline.png"
          alt="Friday Zoomies"
          width={900}
          height={137}
        />

        <h1 className={styles.title}>Let&apos;s get back on track</h1>
        <p className={styles.lede}>
          <strong>Consistency is everything.</strong> Give them their daily pump
          of salmon oil and stick with it. Relief builds over the first 90 days,
          and that&apos;s when you start to see the difference.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.dog}
          src="/illustrations/stick-with-it-dog.jpg"
          alt="A golden retriever sitting and looking up"
          width={816}
          height={816}
        />

        <Sparkles />

        <h2 className={styles.title}>Tips from dog people</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.photo}
          src="/illustrations/get-back-on-track-photo.jpg"
          alt="A hand pumping salmon oil over a bowl of food while a golden retriever waits"
          width={1024}
          height={768}
        />

        <ol className={styles.tips}>
          {TIPS.map((t) => (
            <li key={t.n} className={styles.tip}>
              <span className={styles.badge}>Tip {t.n}</span>
              <h3 className={styles.tipTitle}>{t.title}</h3>
              <p className={styles.tipBody}>{t.body}</p>
            </li>
          ))}
        </ol>

        <Sparkles />

        <h2 className={styles.title}>Got questions?</h2>
        <div className={styles.contact}>
          <span className={styles.contactLabel}>Email us</span>
          <a className={styles.contactLink} href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
        </div>
      </main>
      <ScrollHint />
    </>
  );
}
