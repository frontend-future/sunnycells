import type { Metadata } from "next";
import styles from "./oil.module.css";

export const metadata: Metadata = {
  title: "TriPure Omega-3 Oil images | Friday Zoomies",
  robots: { index: false, follow: false },
};

const DIR = "/reference/oil";

type Img = { file: string; label: string; size: string; transparent?: boolean };

/* Add a file to public/reference/oil and one line here. Only TriPure-labelled bottles belong in this list. */
const GROUPS: { title: string; note: string; images: Img[] }[] = [
  {
    title: "Transparent",
    note: "Bottle only, no background. Checkerboard shows the transparency.",
    images: [
      { file: "tripure-cutout.png", label: "Front, straight", size: "600 x 600", transparent: true },
      { file: "tripure-cutout-tilt-right.png", label: "Front, tilted right 12 degrees", size: "1100 x 1100", transparent: true },
      { file: "tripure-cutout-tilt-left.png", label: "Front, tilted left 12 degrees", size: "1100 x 1100", transparent: true },
    ],
  },
  {
    title: "On brand backgrounds",
    note: "Square, bottle centered, ready for ads and thumbnails.",
    images: [
      { file: "tripure-on-blue.png", label: "Friday Zoomies blue", size: "1080 x 1080" },
      { file: "tripure-on-navy.png", label: "Navy", size: "1080 x 1080" },
      { file: "tripure-on-sky.png", label: "Sky", size: "1080 x 1080" },
      { file: "tripure-on-tint.png", label: "Light tint", size: "1080 x 1080" },
      { file: "tripure-front-white.png", label: "White, original product shot", size: "600 x 600" },
    ],
  },
  {
    title: "Product page graphics",
    note: "Square graphics from the TriPure product page.",
    images: [
      { file: "tripure-graphic-targeted-relief.png", label: "Targeted relief in every pump", size: "1024 x 1024" },
      { file: "tripure-graphic-day-1-day-90.png", label: "Day 1 and day 90", size: "1024 x 1024" },
      { file: "tripure-graphic-only-the-best.png", label: "Only the best for your dog", size: "1024 x 1024" },
      { file: "tripure-graphic-guarantee-save57.png", label: "Guarantee and 57% off", size: "1024 x 1024" },
    ],
  },
];

export default function Page() {
  return (
    <main className={styles.page}>
      <h1>TriPure Omega-3 Oil images</h1>
      <p className={styles.lead}>Tap Download under any image. Files are PNG.</p>
      {GROUPS.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          <p className={styles.note}>{g.note}</p>
          <div className={styles.grid}>
            {g.images.map((i) => (
              <figure key={i.file} className={styles.card}>
                <div className={i.transparent ? styles.checker : styles.plain}>
                  <img src={`${DIR}/${i.file}`} alt={`TriPure Omega-3 Oil: ${i.label}`} loading="lazy" />
                </div>
                <figcaption>
                  <b>{i.label}</b>
                  <span>{i.size} px</span>
                </figcaption>
                <a className={styles.btn} href={`${DIR}/${i.file}`} download={i.file}>Download</a>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
