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
  ["EPAX", "Concentrated omega-3 oils. High EPA and DHA per ml, so a smaller sachet."],
];

export default function RfqPage() {
  return (
    <main className={s.page}>
      <header className={s.head}>
        <p className={s.eyebrow}>Request for quote</p>
        <h1 className={s.h1}>Daily Omegas for Dogs</h1>
        <p className={s.contact}>
          <span><strong>Jake Lundkovsky</strong>, Friday Zoomies</span>
          <span className={s.dot} aria-hidden="true">·</span>
          <a href="mailto:jake@fridayzoomies.com">jake@fridayzoomies.com</a>
          <span className={s.dot} aria-hidden="true">·</span>
          <a href="https://wa.me/16787358452">WhatsApp +1 678-735-8452</a>
          <span className={s.dot} aria-hidden="true">·</span>
          <a href="https://www.linkedin.com/in/jakelundkovsky/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
        <p className={s.lede}>
          Friday Zoomies is a pet supplement brand already selling omega oil for dogs in the USA. We are planning to
          scale in 2027 by launching our own single serving line. Below is the mockup and spec for what we would like
          to produce.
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
        <p className={s.p}>
          <strong className={s.target}>The target is 70–140 mg EPA + DHA per kg per day.</strong> We are not particular
          about which oil is used, as long as we hit that target and the flavor is palatable to dogs.
          Since we serve dogs from under 5 kg to over 50 kg, we may need a couple of sachet sizes (or sachet quantities)
          in a box, so that every dog gets a proper month&apos;s supply for their weight. Once we understand what strength oils you can provide, we can share a better sizing plan that is suitable
          for all dog sizes.
        </p>
        <h3 className={s.h3}>Some ideas, but not limited to:</h3>
        <ul className={s.cards}>
          {OILS.map(([name, note]) => (
            <li key={name} className={s.card}>
              <strong>{name}</strong>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
