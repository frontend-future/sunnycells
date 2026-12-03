import type { Metadata } from "next";
import { CheckinPing } from "@/components/fz-pages/CheckinPing";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Good to know | Friday Zoomies" };

/* A single screen with no scroll. Spacing is a share of window height, taken from the
   reference layout, so the proportions hold at any size. */
export default function GoodToKnowPage() {
  return (
    <main className={styles.page}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.logo} src="/brand/fridayzoomies/logo-oneline.png" alt="Friday Zoomies" width={900} height={137} />
      <h1 className={styles.title}>Good to know</h1>
      <p className={styles.copy}>
        We want to make sure your dog is getting the most out of it. Someone from our team will reach out to check in, and if there&apos;s anything we can do to help, we will.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.dog} src="/illustrations/good-to-know-dog.jpg" alt="A golden retriever leaping up on its hind legs" width={768} height={1024} />
      <CheckinPing />
    </main>
  );
}
