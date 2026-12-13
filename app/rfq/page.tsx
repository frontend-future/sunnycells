import type { Metadata } from "next";
import Image from "next/image";
import s from "./rfq.module.css";

export const metadata: Metadata = {
  title: "Request for quote | Friday Zoomies",
  description: "Friday Zoomies Omega Oil: 28 single-serve fish oil sachets, nitrogen flushed.",
  robots: { index: false, follow: false },
};

const SPEC: [string, string][] = [
  ["Product", "Omega Oil, daily omega-3 for dogs"],
  ["Pack", "Retail carton of 28 single-serve sachets (28 days)"],
  ["Sachet fill", "2.5 ml to 20 ml, set by the strength of the oil (see below)"],
  ["Oil", "Fish oil, sourced for EPA and DHA content (options below)"],
  ["Filling", "Each sachet nitrogen flushed before sealing"],
  ["Sachet", "Flat sachet with tear notches, printed film (artwork shown)"],
  ["Carton", "Printed folding carton, 28 sachets per box"],
];

const OILS: [string, string][] = [
  ["Anchovy", "Typically the highest EPA and DHA per ml, so the smallest sachet."],
  ["Salmon", "Our current oil. Lower concentration, so a larger fill."],
  ["Generic fish oil", "Any food grade fish oil that meets the EPA and DHA target."],
];

const ASK: string[] = [
  "Minimum order quantity, in cartons and in sachets",
  "Price per carton at 5,000, 10,000 and 25,000 cartons",
  "Smallest and largest fill your line runs, and whether one line covers 2.5 ml to 20 ml",
  "Nitrogen flushing: residual oxygen target and how you verify it",
  "Film structure and oxygen barrier, and shelf life you can support",
  "Whether you source the oil, or we supply it",
  "Lead time from approved artwork to shipment",
  "Where the product is made, and your food or feed safety certifications",
  "Whether you can export to the US and support FDA registration",
];

export default function RfqPage() {
  return (
    <main className={s.page}>
      <header className={s.head}>
        <p className={s.eyebrow}>Request for quote</p>
        <h1 className={s.h1}>Omega Oil sachets for dogs</h1>
        <p className={s.lede}>
          Friday Zoomies is a US pet supplement brand. We are looking for a manufacturer to fill and pack a box of 28
          nitrogen flushed fish oil sachets. This page is the spec and the artwork.
        </p>
      </header>

      <section className={s.pics}>
        <figure>
          <Image src="/rfq/box.webp" alt="Friday Zoomies Omega Oil carton of 28 single-serve sachets, with two sachets in front" width={1024} height={1024} className={s.img} priority />
          <figcaption>Retail carton, 28 single-serve sachets</figcaption>
        </figure>
        <figure>
          <Image src="/rfq/sachet.webp" alt="A single Friday Zoomies Omega Oil sachet with a drop of golden oil" width={1024} height={1024} className={s.img} />
          <figcaption>Single sachet</figcaption>
        </figure>
      </section>
      <p className={s.note}>Renders for reference. Final artwork and dielines will follow once we choose a partner.</p>

      <section className={s.block}>
        <h2 className={s.h2}>Specification</h2>
        <dl className={s.spec}>
          {SPEC.map(([k, v]) => (
            <div key={k} className={s.row}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={s.block}>
        <h2 className={s.h2}>Oil options</h2>
        <p className={s.p}>
          What we care about is EPA and DHA per sachet. The fill size changes with the oil: a stronger oil needs fewer
          ml to deliver the same dose, so the sachet runs from 2.5 ml (concentrated) up to 20 ml (lower strength).
          Please quote each option you can supply, with the EPA and DHA content per ml.
        </p>
        <ul className={s.cards}>
          {OILS.map(([name, note]) => (
            <li key={name} className={s.card}>
              <strong>{name}</strong>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.block}>
        <h2 className={s.h2}>What we need in your quote</h2>
        <ul className={s.list}>
          {ASK.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
