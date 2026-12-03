import type { Metadata } from "next";
import { CheckinPing } from "@/components/fz-pages/CheckinPing";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Stick with it | Friday Zoomies" };

/* One screen, no scroll. Spacing is a share of window height, so the proportions hold at any size. */
export default function StickWithItPage() {
  return (
    <main className={styles.page}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.logo} src="/brand/fridayzoomies/logo-oneline.png" alt="Friday Zoomies" width={900} height={137} />
      <h1 className={styles.title}>Stick with it</h1>
      <p className={styles.copy}>
        We get it. Results take time. <strong>Keep giving it every day and the difference will show up.</strong> Consistency is everything, and the more you stick with it, the harder it works.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.dog} src="/illustrations/stick-with-it-dog.jpg" alt="A golden retriever sitting and looking up" width={816} height={816} />
      <CheckinPing />
    </main>
  );
}
