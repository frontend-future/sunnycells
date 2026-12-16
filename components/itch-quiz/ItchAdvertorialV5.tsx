"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/core/Wordmark";
import { RATING } from "@/lib/products/dog-itch";
import { itchFridayZoomiesQuiz } from "@/lib/quiz/itchFridayZoomies";
import { OIL_SAVE_PCT } from "@/lib/quiz/fzPlans";
import { writeAnswer } from "@/lib/quiz/store";
import s from "./itch-advertorial-v5.module.css";

/* Educational advertorial for the salmon oil: seven full screens, then two questions, then the v2
   plans page. Continue moves one screen, Skip jumps to the weight question. */

const ART = "/quiz/fridayzoomies";
const OFFER = "/quiz/itch/v2/results/plans";

const SIGNS = [
  "Itching and scratching",
  "Paw licking",
  "Head shaking or ear scratching",
  "Paws or ears that smell yeasty",
  "Dry, flaky skin",
  "Red patches",
  "Heavy shedding",
  "A dull coat",
];

const COMPARE = [
  ["The #1 clinically studied nutrient for dogs", "37 Published Studies!"],
  ["Fast & Easy", "Just one pump a day over dinner."],
  ["Fixes the root cause", "Supports the barrier that keeps moisture in and irritants out."],
  ["Over 250mg of Omega-3s per serving", "Natural EPA and DHA to support healthy inflammatory response and skin cell repair."],
  ["Zero toxic ingredients", ""],
];

/* The plans page reads dog-size to pick the pump count: "Large" means two pumps, over 40 lbs. */
const WEIGHTS = [
  ["Small, under 20 lbs", "Small (under 20 lbs)"],
  ["Medium, 20 to 40 lbs", "Medium (20-50 lbs)"],
  ["Large, over 40 lbs", "Large (50-90 lbs)"],
];

/* One URL, so the screens report themselves: the same quiz_step event the routed funnels send, read
   the same way in PostHog. Order matters, one slug per screen with the two questions last. */
const STEPS = ["landing", "why-omega-3s", "signs", "product", "compare", "vet", "reviews", "weight", "itchy"];
const counted = new Set<number>();
function track(event: string, index: number) {
  const step = { quiz: "itch/v5", index, slug: STEPS[index], stage: index > 6 ? "question" : "landing" };
  if (posthog.__loaded) posthog.capture(event, step);
}
function seenStep(index: number) {
  if (counted.has(index)) return;
  counted.add(index);
  track("quiz_step", index);
}

/* The looping cartoons from the v2 education slides. */
function Loop({ video }: { video: string }) {
  return <video src={`${ART}/edu/${video}.mp4`} poster={`${ART}/edu/${video}.webp`} autoPlay loop muted playsInline aria-hidden="true" className={s.art} />;
}

export function ItchAdvertorialV5() {
  const router = useRouter();
  const scroller = useRef<HTMLDivElement>(null);
  const quiz = useRef<HTMLElement>(null);
  const [onQuiz, setOnQuiz] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [weighed, setWeighed] = useState(false);

  useEffect(() => {
    router.prefetch(OFFER);
    const seen = new IntersectionObserver(([e]) => setOnQuiz(e.isIntersecting), { root: scroller.current, threshold: 0.6 });
    seen.observe(quiz.current!);
    const screens = [...scroller.current!.children];
    const steps = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) seenStep(screens.indexOf(e.target));
    }, { root: scroller.current, threshold: 0.5 });
    screens.forEach((el) => steps.observe(el));
    return () => { seen.disconnect(); steps.disconnect(); };
  }, [router]);

  const next = () => {
    const box = scroller.current!;
    const screens = [...box.children] as HTMLElement[];
    screens.find((el) => el.offsetTop > box.scrollTop + box.clientHeight / 2)?.scrollIntoView({ behavior: "smooth" });
  };
  const skip = () => {
    const box = scroller.current!;
    const from = [...box.children].findLastIndex((el) => (el as HTMLElement).offsetTop <= box.scrollTop + box.clientHeight / 2);
    track("quiz_skip", Math.max(from, 0));
    box.scrollTo({ top: quiz.current!.offsetTop, behavior: "instant" });
  };
  const weigh = (value: string) => {
    writeAnswer(itchFridayZoomiesQuiz.id, "dog-size", value);
    setWeighed(true);
    seenStep(STEPS.indexOf("itchy"));
  };
  /* Keeps the ad's tracking parameters on the way to the offer. */
  const finish = () => router.push(OFFER + window.location.search);

  return (
    <div className={s.page}>
      <header className={s.header}>
        <Wordmark size={24} />
      </header>

      <div ref={scroller} className={s.scroller} onScroll={(e) => setAtStart(e.currentTarget.scrollTop < 40)}>
        <section className={`${s.screen} ${s.top}`}>
          <p className={s.sale}>Christmas sale | Save {OIL_SAVE_PCT}% on your first month</p>
          <Image src="/quiz/itch/hero-before.webp" alt="A golden retriever scratching behind its ear on a living room rug" width={1024} height={1024} priority className={s.heroArt} />
          <p className={s.trust}>
            <span className={s.stars} aria-hidden="true">★★★★★</span>
            <span>{RATING.score} out of 5 from {RATING.count} reviews</span>
          </p>
          <h1 className={s.headline}>Does Your Dog Scratch, Lick Their Paws, Or Shake Their Head? Try This Omega Oil You Pump Over Dinner</h1>
        </section>

        <section className={`${s.screen} ${s.fit}`}>
          <Loop video="what-to-expect" />
          <h2>Why Omega-3s Are Important For Seasonal Allergies &amp; Itching</h2>
          <p>Most owners are surprised to hear their dog&apos;s itching, paw licking, and head shaking habit can trace back to their diet: <strong><u>a deficiency in omega-3s</u></strong>. Most kibble is heavy in omega-6s but light in <strong>omega-3s, the fats that your dog&apos;s skin barrier needs to repair itself</strong>.</p>
          <p>But these are just 3 of many signs your dog may be running low. Here are some others!</p>
        </section>

        <section className={s.screen}>
          <h2>What Are The Signs Your Dog&apos;s Skin Needs Help?</h2>
          <p>Here is what to look for:</p>
          <ul className={s.checks}>
            {SIGNS.map((sign) => <li key={sign}>{sign}</li>)}
          </ul>
        </section>

        <section className={`${s.screen} ${s.sunk} ${s.fit}`}>
          <h2>Feed Your Dog&apos;s Skin From The Inside With Friday Zoomies Pure Omega Salmon Oil</h2>
          <Loop video="omega-3" />
          <p>The good news is that you don&apos;t need to change their food. <strong>One pump a day</strong> over dinner adds the omega-3s most kibble is missing, to give their skin the support it needs. Zero junk fillers, ever.</p>
        </section>

        <section className={s.screen}>
          <h2>Be Consistent: Omega-3s Proven <u>6x More Effective</u> Than Placebo For Itching Relief</h2>
          <table className={s.table}>
            <thead>
              <tr>
                <td />
                <th scope="col">Friday Zoomies</th>
                <th scope="col">Shampoos and sprays</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([title, body]) => (
                <tr key={title}>
                  <th scope="row">{title}<span>{body}</span></th>
                  <td className={s.yes} aria-label="Yes">✓</td>
                  <td className={s.no} aria-label="No">✕</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className={`${s.checks} ${s.box}`}>
            <li>One serving a day</li>
            <li>Relief they can feel</li>
            <li>Dosed by your dog&apos;s weight</li>
          </ul>
        </section>

        <section className={`${s.screen} ${s.sunk}`}>
          <h2>Vet-reviewed...</h2>
          <Image src={`${ART}/pdp-v2/vet-quote.webp`} alt="Dr. Marcus Reed, DVM: Salmon oil gives your dog EPA and DHA, the omega-3s skin cells use to settle their own inflammatory response. With daily use, itching improves greatly over the first weeks. As a bonus, the natural omega-3s support joints and healthy aging." width={1098} height={1106} className={s.art} />
        </section>

        <section className={s.screen}>
          <h2>Join The Dog Owners Choosing Friday Zoomies</h2>
          <Image src={`${ART}/pdp-v2/reviews.webp`} alt={`Three dog parent reviews and a ${RATING.score} out of 5 rating from ${RATING.count} reviews`} width={1024} height={1024} className={s.art} />
        </section>

        <section ref={quiz} className={`${s.screen} ${s.sunk} ${s.quiz}`}>
          <h2>{weighed ? "Is your dog scratching, licking their paws, shaking their head or showing dry skin?" : "How much does your dog weigh?"}</h2>
          {weighed
            ? ["Yes", "No"].map((label) => <button key={label} type="button" className={s.choice} onClick={finish}>{label}</button>)
            : WEIGHTS.map(([label, value]) => <button key={label} type="button" className={s.choice} onClick={() => weigh(value)}>{label}</button>)}
        </section>
      </div>

      {!onQuiz && (
        <nav className={s.bar}>
          <button type="button" className={s.skip} onClick={skip}>Skip</button>
          <button type="button" className={s.go} onClick={next}>{atStart ? "Learn More" : "Continue"}</button>
        </nav>
      )}
    </div>
  );
}
