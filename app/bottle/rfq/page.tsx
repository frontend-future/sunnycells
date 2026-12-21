import type { Metadata } from "next";
import Image from "next/image";
import s from "../../rfq/rfq.module.css";

export const metadata: Metadata = {
  title: "Request for quote, filled pump bottles | Friday Zoomies",
  description: "Friday Zoomies Omega Oil: filled 150 mL and 300 mL pump bottles of omega-3 oil for dogs.",
  robots: { index: false, follow: false },
};

const SPEC: [string, string][] = [
  ["Oil", "Refined fish oil, ideally anchovy or another similarly high-EPA oil. Ideally 18/12 (EPA ≥18%, DHA ≥12%), TOTOX ≤15, with vitamin E (mixed tocopherols) added"],
  ["COA required", "For the bulk oil used and for the finished product, with actual results and matching lot numbers"],
  ["Bottles", "150 mL with a 2.5 mL/stroke pump, and 300 mL with a 5 mL/stroke pump"],
  ["Pump", "Airless preferred. If airless isn't available, please quote a standard pump (leak-proof, no dripping), ideally with the bottle nitrogen-flushed before sealing"],
  ["Materials", "Bottle, pump, and seals must be compatible with omega oil (e.g., PP, PET, HDPE; oil-resistant seals). No PS or AS"],
  ["Leak-proof, no dripping", "Tested with omega oil"],
  ["Bottle material", "Opaque or UV-blocking"],
  ["Label", "Custom label, with lot number and expiration date on each unit"],
  ["Target price", "For Cong, our sourcing agent: our target landed price with box is $5 USD or below, ideally"],
];

const ADVISE = [
  "MOQ",
  "Price per filled unit (EXW) at 2,000 / 5,000 / 10,000 pcs",
  "Sample cost",
  "Lead time",
];

export default function BottleRfqPage() {
  return (
    <main className={s.page}>
      <header className={s.head}>
        <p className={s.eyebrow}>Request for quote</p>
        <h1 className={s.h1}>Filled Pump Bottles, Omega Oil for Dogs</h1>
        <div className={s.contact}>
          <span><strong>Jake Lundkovsky</strong>, Friday Zoomies</span>
          <a href="mailto:jake@fridayzoomies.com">jake@fridayzoomies.com</a>
          <a href="https://wa.me/16787358452">WhatsApp +1 678-735-8452</a>
          <a href="https://www.linkedin.com/in/jakelundkovsky/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
        <p className={s.lede}>
          We&apos;re looking for a manufacturer to fill and package omega-3 oil for dogs.
        </p>
      </header>

      <section className={s.pics}>
        <figure>
          <Image src="/bottle-rfq/amber-empty.jpg" alt="Reference: blank amber glass pump bottle with black pump" width={1055} height={1024} className={s.img} priority />
          <figcaption>Reference bottle, unbranded</figcaption>
        </figure>
        <figure>
          <Image src="/bottle-rfq/amber-friday-zoomies.jpg" alt="Mockup: amber glass pump bottle with the Friday Zoomies TriPure Omega-3 Oil label" width={1055} height={1024} className={s.img} />
          <figcaption>Finished product mockup</figcaption>
        </figure>
      </section>
      <p className={s.note}>Renders for reference. Final artwork will follow once we choose a partner.</p>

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
        <h2 className={s.h2}>Please advise</h2>
        <ul className={s.list}>
          {ADVISE.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={s.p} style={{ marginTop: 16 }}>
          <strong>If you offer both pump types, please quote each.</strong>
        </p>
        <p className={s.p}>Thank you.</p>
      </section>
    </main>
  );
}
