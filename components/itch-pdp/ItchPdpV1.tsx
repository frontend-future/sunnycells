"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FZ_PLANS_CONTENT_V2 } from "@/lib/quiz/fridayzoomiesOfferV2";
import { OIL_RECUR, type OilPlan } from "@/lib/quiz/fzPlans";
import { RATING } from "@/lib/products/dog-itch";
import { OIL_NAME } from "@/lib/quiz/fzOrder";
import { trackMetaEvent } from "@/lib/meta";
import { CartDrawer, type CartCard } from "./CartDrawer";
import styles from "./itch-pdp-v1.module.css";

const DIR = "/quiz/fridayzoomies";
const CHECKOUT = "/checkout/itch/v1";
const NAME = "TriPure™ Omega-3 Oil";
const usd = (n: number) => `$${n.toFixed(2)}`;

const GALLERY_REST = [
  { src: `${DIR}/pdp-v2/say-goodbye-itch.webp`, alt: "Say goodbye to obsessive paw licking, head shaking, 3AM scratching, raw red patches and stiff slow mornings" },
  { src: `${DIR}/pdp-v2/targeted-relief-tripure.webp`, alt: "Gentle, targeted relief in every pump: salmon oil, DHA and EPA, and mixed tocopherols" },
  { src: `${DIR}/pdp-v2/day-1-day-90-tripure.webp`, alt: "Day 1 raw and red paw next to a day 90 soft and shiny paw, with the TriPure Omega-3 Oil bottle between them" },
  { src: `${DIR}/pdp-v2/reviews.webp`, alt: "Three dog parent reviews and a 4.8 out of 5 rating from 662 reviews" },
  { src: `${DIR}/pdp-v2/only-the-best-v1.webp`, alt: "Only the best for your dog: based in the USA, 100% natural omega oil derived from salmon, no chicken or beef, just 2 ingredients, with a 90-day guarantee" },
  { src: `${DIR}/pdp-v2/how-much.webp`, alt: "How much do they need: 1 pump daily up to 40 lbs, 2 pumps daily over 40 lbs" },
];

/* Extra customer reviews shown only in the v1 carousel. */
const MORE_REVIEWS: { name: string; body: string }[] = [
  { name: "Macy L.", body: "My 10 year old gsd is prone to itchy skin and hot spots, she also gets a little stiff in her joints at times. Along with her joint supplements and raw fed diet, this was a perfect add on. Within a month her coat is noticeably softer, her itching has almost completely stopped and she is less stiff in the mornings. This product does not have an overly strong smell as some of the previous products I have tried have and my girl seems to love the taste. I highly recommend!" },
  { name: "Cassie S.", body: "My old dog absolutely loves this! I love the improvement in his coat and skin - no more itchy spots and no more dandruff. It also doesn\u2019t have an intense fishy smell, which I appreciate. Over all - I\u2019m very pleased with the results of this product!" },
];

const BULLETS: [string, string][] = [
  ["Your dog isn't being difficult, their skin barrier is asking for help.", " Once you give it what it needs, the scratching, biting and suffering finally stop."],
  ["Skin repairs itself with omega-3s, and most dog food has almost none.", " It's full of omega-6 fats instead, which makes inflammation worse. TriPure\u2122 Omega-3 Oil gives the skin barrier the omega-3s it needs to repair itself."],
  ["You'll feel the difference before you see it.", " Your dog sleeps through the night, stops licking their paws, and starts acting like themselves again."],
  ["Most owners see a change within 2 to 3 weeks.", " Not months, not after endless vet visits. Just consistent daily omega-3s with dinner and a dog that finally gets relief."],
];

/* Two cards, whole dollars. Plan ids p1 and p3 are the Stripe prices in fzPlans: today $34 / $68, then $58 every 4 weeks /
   $159 every 12 weeks (the $49 product price plus shipping). Strikethrough is $49 a bottle. perDay is the card header price (set by hand, not computed). */
const CARDS: CartCard[] = [
  { plan: "p1", label: "Buy 1", total: 34, perDay: "$1.13", was: 49, bottles: 1, recur: 58, weeks: 4 },
  { plan: "p3", label: "Buy 2 + Get 1 FREE", total: 68, perDay: "$0.76", was: 147, bottles: 3, recur: 159, weeks: 12 },
];

const FAQS: [string, string][] = [
  ["What makes TriPure\u2122 Omega-3 Oil different from other allergy supplements?", "Most allergy supplements only cover up the symptoms. TriPure\u2122 goes after the root cause. Dog food is heavy in omega-6 fats and short on omega-3s, so a broken skin barrier has nothing to repair itself with. TriPure\u2122 gives it those omega-3s back. It is also pure three ways. Pure Source: small fish from the cold Humboldt Current, low on the food chain. Pure Process: 10-step refined, cold-clarified and molecularly distilled. Pure Freshness: nitrogen-flushed, batch-tested at TOTOX under 10, and shipped fresh every month."],
  ["How do I give it to my dog?", "Pump it over their dinner. One pump a day for dogs up to 40 lbs, two pumps a day for dogs over 40 lbs."],
  ["How fast will I see results?", "Most owners notice less scratching and licking within 2 to 3 weeks. Coat and skin changes build over the first 90 days, then daily use keeps them there."],
  ["Is TriPure\u2122 safe for long-term daily use?", "Yes. It is food-grade and made for daily use. If your dog is on prescription medication or has a health condition, check with your vet before starting."],
  ["What if it doesn't work for my dog?", "Every order is covered by our 90-day Friday Zoomies Guarantee. Give TriPure\u2122 every day with dinner. If you don't see your dog scratching less, if their coat isn't looking healthier and shinier, or if they don't seem calmer and more like themselves, email our US team within 90 days and we'll refund every penny. Skin changes build over the first 90 days, so that is enough time to judge it. Less than 1% of people ask for a refund. No questions. No hassle."],
  ["What are the key ingredients and how do they work?", "Salmon oil supplies EPA and DHA, the omega-3s that support the skin barrier and a healthy inflammatory response. Mixed tocopherols (vitamin E) keep the oil fresh."],
  ["Does it contain any allergens?", "There is no chicken or beef. It does contain fish, so it is not for dogs with a fish allergy."],
  ["Shipping Information", "Orders ship out within 1 to 2 business days. Once shipped, delivery takes 3 to 5 business days."],
];

const STEPS: [string, string][] = [
  ["Understand the Gap", "Most dog food is heavy in omega-6 fats and short on omega-3s, so once your dog starts itching, the skin barrier has nothing to repair itself with."],
  ["Fill the Gap", "One pump of TriPure\u2122 Omega-3 Oil over dinner gives the skin barrier the omega-3s it needs to repair itself."],
  ["Watch the Itch Fade", "Most owners see less scratching in 2 to 3 weeks, then a softer, shinier coat that continues to improve over the first 90 days."],
];
/* Card colour = the picture's own flat background, so the shrunk art sits in it without a seam. */
const STEP_BG = ["#f2c56c", "#79b9ef", "#f36a54"];
const STEP_IMGS = [`${DIR}/plans/how-v1-gap.webp`, `${DIR}/plans/how-pump.webp`, `${DIR}/plans/how-results.webp`];

const WORKS: [string, string][] = [
  ["Omega-3 EPA and DHA:", " your dog's skin cells use these to settle an overreaction. About 20% of the oil is EPA and DHA, so the itch-scratch cycle loses its fuel instead of just being covered up."],
  ["Skin Barrier Support:", " omega-3s from salmon oil support the skin barrier from the inside out. Less redness, less rawness, and a coat that finally looks the way it should."],
  ["Natural Salmon Oil:", " just salmon oil and mixed tocopherols to keep it fresh. No chicken, no beef, no fillers, nothing artificial."],
];

function Stars({ size = 28 }: { size?: number }) {
  return <span className={styles.stars} style={{ fontSize: size }} aria-label="5 out of 5 stars">★★★★★</span>;
}

export function ItchPdpV1() {
  const router = useRouter();
  const [plan, setPlan] = useState<OilPlan>("p3");
  const [slide, setSlide] = useState(0);
  /* Next day, skipping Sunday. Set after mount so the server and client markup match. */
  const [shipBy, setShipBy] = useState<string | null>(null);
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    setShipBy(d.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" }).replace(",", ""));
  }, []);
  const [rev, setRev] = useState(0);
  const [ri, setRi] = useState(0);
  const [hold, setHold] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [inCart, setInCart] = useState(false);
  const reviews = FZ_PLANS_CONTENT_V2.reviews;
  const carousel = [...reviews, ...MORE_REVIEWS];
  /* Review carousel: moves on every 6 seconds, stops while the pointer is on it or the visitor prefers reduced motion. */
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setRi((n) => (n + 1) % carousel.length), 6000);
    return () => clearInterval(t);
  }, [hold, ri, carousel.length]);
  /* Meta: AddToCart on the add button, InitiateCheckout on the drawer's Secure checkout. Value is what the plan charges today. */
  const trackCart = (event: "AddToCart" | "InitiateCheckout") =>
    trackMetaEvent(event, { currency: "USD", value: CARDS.find((c) => c.plan === plan)!.total, content_ids: ["pure-omega-salmon-oil"], content_type: "product", content_name: OIL_NAME });
  const track = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  /* Hero is a scroll-snap strip (next image peeks on mobile). Scrolling sets the active slide; thumbs scroll the strip. */
  const jumping = useRef(false); // true while a thumbnail click is scrolling the strip, so the in-between slides don't flash
  const onTrackScroll = () => {
    const t = track.current;
    if (jumping.current || !t || !t.children[1]) return;
    const step = (t.children[1] as HTMLElement).offsetLeft - (t.children[0] as HTMLElement).offsetLeft;
    const i = Math.min(GALLERY.length - 1, Math.max(0, Math.round(t.scrollLeft / step)));
    if (i !== slide) setSlide(i);
  };
  /* Mouse drag on the strip (touch already scrolls natively). Snap is off while dragging. On release a short drag
     (15% of a slide) or a quick flick moves exactly one slide; otherwise it springs back. */
  const drag = useRef<{ x: number; left: number; v: number; lx: number; lt: number } | null>(null);
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    const t = track.current!;
    drag.current = { x: e.clientX, left: t.scrollLeft, v: 0, lx: e.clientX, lt: e.timeStamp };
    t.style.scrollSnapType = "none";
    t.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    track.current!.scrollLeft = d.left - (e.clientX - d.x);
    const dt = e.timeStamp - d.lt;
    if (dt > 0) d.v = 0.6 * ((e.clientX - d.lx) / dt) + 0.4 * d.v; // px per ms, smoothed
    d.lx = e.clientX; d.lt = e.timeStamp;
  };
  const onUp = () => {
    const t = track.current;
    const d = drag.current;
    if (!d || !t) return;
    drag.current = null;
    const step = (t.children[1] as HTMLElement).offsetLeft - (t.children[0] as HTMLElement).offsetLeft;
    const from = Math.round(d.left / step);
    const dx = t.scrollLeft - d.left; // positive = dragged toward the next slide
    const flick = Math.abs(d.v) > 0.35;
    const dir = flick ? (d.v < 0 ? 1 : -1) : Math.abs(dx) > step * 0.15 ? (dx > 0 ? 1 : -1) : 0;
    goTo(Math.min(GALLERY.length - 1, Math.max(0, from + dir)));
    setTimeout(() => { t.style.scrollSnapType = ""; }, 500);
  };
  const goTo = (i: number) => {
    const t = track.current;
    if (!t) return;
    setSlide(i);
    jumping.current = true;
    const done = () => { jumping.current = false; t.removeEventListener("scrollend", done); };
    t.addEventListener("scrollend", done);
    setTimeout(done, 800); // fallback for browsers without scrollend
    t.scrollTo({ left: (t.children[i] as HTMLElement).offsetLeft - (t.children[0] as HTMLElement).offsetLeft, behavior: "smooth" });
  };
  /* Keep the active thumbnail in view in the one-line thumbnail strip. */
  useEffect(() => {
    const t = thumbs.current;
    const el = t?.children[slide] as HTMLElement | undefined;
    if (t && el) t.scrollTo({ left: el.offsetLeft - (t.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [slide]);
  const r = reviews[rev % reviews.length];

  const GALLERY = [
    { src: `${DIR}/itch-v1/hero-${plan === "p3" ? 3 : 1}.webp`, alt: plan === "p3" ? "Buy 2 and get 1 free: three bottles of Friday Zoomies TriPure Omega-3 Oil for $68, save $79, 4.8 out of 5 from 662 reviews" : "One bottle of Friday Zoomies TriPure Omega-3 Oil for $34, 4.8 out of 5 from 662 reviews" },
    ...GALLERY_REST,
  ];

  return (
    <div className={styles.page}>
      <div className={styles.top}>90-Day Money-Back Guarantee</div>
      <header className={styles.nav}>
        <div className={styles.navIn}>
          <img className={styles.logo} src="/brand/fridayzoomies/logo-oneline.png" alt="Friday Zoomies" />
          <button type="button" className={styles.cart} onClick={() => setCartOpen(true)} aria-label={`Open cart, ${inCart ? 1 : 0} item`}>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 4h3l2 11h10l2-8H7" /><circle cx="9" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" /></svg>
            {inCart && <span className={styles.cartCount}>1</span>}
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.gallery}>
          <div className={styles.heroTrack} ref={track} onScroll={onTrackScroll} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
            {GALLERY.map((g, i) => (
              <div key={g.src} className={styles.heroImg}>
                <img src={g.src} alt={g.alt} loading={i === 0 ? "eager" : "lazy"} />
              </div>
            ))}
          </div>
          <div className={styles.thumbs} ref={thumbs}>
            {GALLERY.map((g, i) => (
              <button key={g.src} className={i === slide ? styles.thumbOn : styles.thumb} onClick={() => goTo(i)} aria-label={`Show image ${i + 1}`}>
                <img src={g.src} alt="" />
              </button>
            ))}
          </div>
        </section>

        <section className={styles.buy}>
          <h1 className={styles.title}>{NAME}: Anti-Itch, Skin and Seasonal Relief for Dogs</h1>
          <p className={styles.sub}><u>The only way to stop the scratching, without expensive vet visits or harsh medications</u></p>
          <ul className={styles.bullets}>
            {BULLETS.map(([b, t]) => (
              <li key={b}><i className={styles.tick} />
                <span><b>{b}</b>{t}</span></li>
            ))}
          </ul>

          <div className={styles.rule}><span>FINAL SUPERSAVINGS</span></div>
          <div className={styles.cards}>
            {CARDS.map((c) => (
              <div key={c.plan} className={styles.cardWrap}>
                {c.bottles === 3 && <span className={styles.popular}>Most popular</span>}
                <button className={plan === c.plan ? styles.cardOn : styles.card} onClick={() => setPlan(c.plan)}>
                  <span className={styles.cardHead}>{c.perDay} / day</span>
                  <span className={styles.cardImgs} aria-hidden="true">
                    {Array.from({ length: c.bottles }, (_, i) => <img key={i} src={`${DIR}/oil-bottle-cutout-tripure.webp`} alt="" />)}
                  </span>
                  <span className={styles.radio}>{plan === c.plan ? <i /> : null}</span>
                  <b className={styles.cardLabel}>{c.label}</b>
                  <b className={styles.cardPrice}>${c.total}</b>
                  <s className={styles.was}>${c.was}</s>
                </button>
              </div>
            ))}
          </div>

          <button className={`${styles.cta} ${styles.ctaGap}`} onClick={() => { trackCart("AddToCart"); setInCart(true); setCartOpen(true); }}>
            <span className={styles.ctaMain}>${CARDS.find((c) => c.plan === plan)!.total} · Add to cart</span>
            <span className={styles.ctaSub}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>90 day money-back guarantee</span>
          </button>

          <p className={styles.ships}>
            <span><i className={styles.dot} />Ships by <b>{shipBy ?? "tomorrow"}</b></span>
            <span><svg width="24" height="13" viewBox="0 0 19 10" aria-hidden="true"><rect y="0.000" width="19" height="0.769" fill="#B22234" /><rect y="0.769" width="19" height="0.769" fill="#fff" /><rect y="1.538" width="19" height="0.769" fill="#B22234" /><rect y="2.308" width="19" height="0.769" fill="#fff" /><rect y="3.077" width="19" height="0.769" fill="#B22234" /><rect y="3.846" width="19" height="0.769" fill="#fff" /><rect y="4.615" width="19" height="0.769" fill="#B22234" /><rect y="5.385" width="19" height="0.769" fill="#fff" /><rect y="6.154" width="19" height="0.769" fill="#B22234" /><rect y="6.923" width="19" height="0.769" fill="#fff" /><rect y="7.692" width="19" height="0.769" fill="#B22234" /><rect y="8.462" width="19" height="0.769" fill="#fff" /><rect y="9.231" width="19" height="0.769" fill="#B22234" /><rect width="7.6" height="5.385" fill="#3C3B6E" /><circle cx="0.80" cy="0.60" r="0.22" fill="#fff" /><circle cx="2.05" cy="0.60" r="0.22" fill="#fff" /><circle cx="3.30" cy="0.60" r="0.22" fill="#fff" /><circle cx="4.55" cy="0.60" r="0.22" fill="#fff" /><circle cx="5.80" cy="0.60" r="0.22" fill="#fff" /><circle cx="1.42" cy="1.32" r="0.22" fill="#fff" /><circle cx="2.67" cy="1.32" r="0.22" fill="#fff" /><circle cx="3.92" cy="1.32" r="0.22" fill="#fff" /><circle cx="5.17" cy="1.32" r="0.22" fill="#fff" /><circle cx="0.80" cy="2.04" r="0.22" fill="#fff" /><circle cx="2.05" cy="2.04" r="0.22" fill="#fff" /><circle cx="3.30" cy="2.04" r="0.22" fill="#fff" /><circle cx="4.55" cy="2.04" r="0.22" fill="#fff" /><circle cx="5.80" cy="2.04" r="0.22" fill="#fff" /><circle cx="1.42" cy="2.76" r="0.22" fill="#fff" /><circle cx="2.67" cy="2.76" r="0.22" fill="#fff" /><circle cx="3.92" cy="2.76" r="0.22" fill="#fff" /><circle cx="5.17" cy="2.76" r="0.22" fill="#fff" /><circle cx="0.80" cy="3.48" r="0.22" fill="#fff" /><circle cx="2.05" cy="3.48" r="0.22" fill="#fff" /><circle cx="3.30" cy="3.48" r="0.22" fill="#fff" /><circle cx="4.55" cy="3.48" r="0.22" fill="#fff" /><circle cx="5.80" cy="3.48" r="0.22" fill="#fff" /><circle cx="1.42" cy="4.20" r="0.22" fill="#fff" /><circle cx="2.67" cy="4.20" r="0.22" fill="#fff" /><circle cx="3.92" cy="4.20" r="0.22" fill="#fff" /><circle cx="5.17" cy="4.20" r="0.22" fill="#fff" /><circle cx="0.80" cy="4.92" r="0.22" fill="#fff" /><circle cx="2.05" cy="4.92" r="0.22" fill="#fff" /><circle cx="3.30" cy="4.92" r="0.22" fill="#fff" /><circle cx="4.55" cy="4.92" r="0.22" fill="#fff" /><circle cx="5.80" cy="4.92" r="0.22" fill="#fff" /><circle cx="1.42" cy="5.64" r="0.22" fill="#fff" /><circle cx="2.67" cy="5.64" r="0.22" fill="#fff" /><circle cx="3.92" cy="5.64" r="0.22" fill="#fff" /><circle cx="5.17" cy="5.64" r="0.22" fill="#fff" /><circle cx="0.80" cy="6.36" r="0.22" fill="#fff" /><circle cx="2.05" cy="6.36" r="0.22" fill="#fff" /><circle cx="3.30" cy="6.36" r="0.22" fill="#fff" /><circle cx="4.55" cy="6.36" r="0.22" fill="#fff" /><circle cx="5.80" cy="6.36" r="0.22" fill="#fff" /></svg>Tracked <b>US</b> Shipping</span>
          </p>
          <ul className={styles.notes}>
            <li><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 0 0-14-5.3L4 9" /><path d="M4 4v5h5" /><path d="M4 12a8 8 0 0 0 14 5.3L20 15" /><path d="M20 20v-5h-5" /></svg>Refill Ships Every 4 Weeks</li>
            <li><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>Try Risk-Free for 90 Days or 100% Money Back</li>
            <li><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" /><path d="M7.5 15h9" /></svg>3rd Party Lab Tested</li>
          </ul>

          <div className={styles.quote}>
            <button onClick={() => setRev(rev + reviews.length - 1)} aria-label="Previous review">‹</button>
            <img src={r.photo} alt="" />
            <p>{r.body}<br /><b>{r.name}</b> <Stars size={16} /></p>
            <button onClick={() => setRev(rev + 1)} aria-label="Next review">›</button>
          </div>

          <div className={styles.faq}>
            {FAQS.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>
      </main>

      <section className={styles.how}>
        <h2>How Does It Work?</h2>
        <div className={styles.steps}>
          {STEPS.map(([t, s], i) => (
            <div key={t} className={styles.step} style={{ background: STEP_BG[i] }}>
              <span className={styles.stepHead}><small>Step {i + 1}</small><b>{t}</b></span>
              <img src={STEP_IMGS[i]} alt="" />
              <em className={styles.stepSub}>{s}</em>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.real}>
        <div>
          <h2>Not just "allergy relief": it's real immune balance</h2>
          <p>Most allergy products only mask the symptoms. They stop the itch temporarily but never address <i>why</i> your dog keeps reacting in the first place.</p>
          <p>This formula works deeper, helping your dog's skin <b>learn how to settle itself again.</b></p>
          <ul className={styles.works}>
            {WORKS.map(([b, t]) => (<li key={b}><i className={styles.tickRed} /><span><b>{b}</b>{t}</span></li>))}
          </ul>
          <p className={styles.u}><b><u>What You'll See: No more paw biting. No more hot spots. No more sleepless nights listening to your dog scratch.</u></b></p>
          <p className={styles.u}><b><u>Just a calmer, happier dog &amp; peace of mind for you.</u></b></p>
        </div>
        <img className={styles.kbImg} src={`${DIR}/pdp-v2/key-benefits-v1.webp`} alt="Key benefits of TriPure Omega-3 Oil: soothes itchy skin and reduces scratching, supports a healthy inflammatory response, natural omega oil derived from salmon with no fillers, supports joints and a sharp mind, softer skin and a shinier coat. Vet formulated." />
      </section>

      <section className={styles.reviews}>
        <h2>What do our customers say?</h2>
        <p className={styles.excel}>Excellent {RATING.score}/5 <Stars size={34} /></p>
        <p className={styles.based}>Based on <button type="button" className={styles.toTop} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{RATING.count}</button> Reviews</p>
        <div className={styles.revCar} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <button type="button" className={styles.revArrow} onClick={() => setRi((n) => (n + carousel.length - 1) % carousel.length)} aria-label="Previous review">&larr;</button>
          <div className={styles.revView}>
            <div className={styles.revTrack} style={{ transform: `translateX(-${ri * 100}%)` }}>
              {carousel.map((x) => (
                <article key={x.name} className={styles.revSlide}><Stars size={34} /><p>{x.body}</p><small>{x.name}</small></article>
              ))}
            </div>
          </div>
          <button type="button" className={styles.revArrow} onClick={() => setRi((n) => (n + 1) % carousel.length)} aria-label="Next review">&rarr;</button>
        </div>
      </section>

      <section className={styles.promise}>
        <h2>We guarantee your dog feels better, or it's on us</h2>
        <p>If you don't notice your dog scratching less by week three...<br />If their coat doesn't start looking healthier and shinier...<br />If they don't seem calmer, more comfortable, and more like themselves again...</p>
        <p><b>We'll refund every penny. No questions. No hassle.</b></p>
        <p>Because once you see your dog stop suffering, stop biting, scratching, and squirming, you'll never go back to watching them struggle through allergy season again.</p>
        <p><b><em>That's the Friday Zoomies promise.</em></b></p>
      </section>

      <footer className={styles.foot}>
        <div className={styles.legal}>
          <span>© 2026 Friday Zoomies</span>
          <p>*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.</p>
        </div>
        <img className={styles.footLogo} src="/brand/fridayzoomies/logo-oneline.png" alt="Friday Zoomies" />
      </footer>
      <CartDrawer
        open={cartOpen}
        inCart={inCart}
        card={CARDS.find((c) => c.plan === plan)!}
        upgrade={plan === "p1" ? CARDS.find((c) => c.plan === "p3")! : null}
        image={`${DIR}/oil-bottle-cutout-tripure.webp`}
        name={NAME}
        onClose={() => setCartOpen(false)}
        onRemove={() => setInCart(false)}
        onSwitch={setPlan}
        minPlan="p1"
        maxPlan="p3"
        onCheckout={() => { trackCart("InitiateCheckout"); router.push(`${CHECKOUT}?plan=${plan}`); }}
      />
    </div>
  );
}
