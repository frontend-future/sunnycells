import type { Metadata } from "next";
import { CheckinPing } from "@/components/fz-pages/CheckinPing";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Watch it work | Friday Zoomies" };

/* One screen, no scroll. Spacing is a share of window height, so the proportions hold at any size. */
export default function WatchItWorkPage() {
  return (
    <main className={styles.page}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.logo} src="/brand/fridayzoomies/logo-oneline.png" alt="Friday Zoomies" width={900} height={137} />
      <h1 className={styles.title}>Watch it work</h1>
      <p className={styles.copy}>
        <strong>Keep going.</strong> Daily use is everything. The more consistent you are, the more their relief builds over the first 90 days. Stick with it and you&apos;ll see it.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.dog} src="/illustrations/watch-it-work-dog.jpg" alt="A golden retriever trotting toward you" width={816} height={816} />
      <CheckinPing />
    </main>
  );
}
