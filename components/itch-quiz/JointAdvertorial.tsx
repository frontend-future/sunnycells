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
const OFFER = "/quiz/joint/v2/results/plans";

const SIGNS = [
  "Takes a few tries to stand up",
  "Stiff for the first few steps",
  "Stops at the bottom of the stairs",
  "Waits to be lifted into the car",
  "Hesitates before jumping on the couch",
  "Turns back early on walks",
  "Bunny hops when running",
  "Licks at one hip or knee",
];

const COMPARE = [
  ["The #1 clinically studied nutrient for dogs", "37 Published Studies!"],
  ["Over 250mg of Omega-3s per pump", "Natural EPA and DHA that turn down inflammation signals behind stiff, sore joints."],
  ["82% of dogs put more weight on the affected limb within 90 days", "2x the benefit!"],
  ["Fast & Easy", "Just one pump a day over the food they already eat."],
  ["Zero junk fillers", ""],
];

/* Shared with the joint plans page. */
export function JointCompareTable() {
  return (
    <table className={s.table}>
      <thead>
        <tr>
          <td />
          <th scope="col">Friday Zoomies</th>
          <th scope="col">Most joint chews</th>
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
  );
}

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
  const step = { quiz: "joint/v2", index, slug: STEPS[index], stage: index > 6 ? "question" : "landing" };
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

export function JointAdvertorial() {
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
          <Image src="/quiz/joint/hero-before.webp" alt="An older golden retriever struggling to stand up on a wood floor" width={1024} height={1024} priority className={s.heroArt} />
          <p className={s.trust}>
            <span className={s.stars} aria-hidden="true">★★★★★</span>
            <span>{RATING.score} out of 5 from {RATING.count} reviews</span>
          </p>
          <h1 className={s.headline}>Is Your Dog Slow To Get Up, Stiff After A Nap, Or Stopping At The Stairs? Try This Omega Oil You Pump Over Dinner</h1>
        </section>

        <section className={`${s.screen} ${s.fit}`}>
          <Loop video="more-than-relief" />
          <h2>Why Omega-3s Matter For Stiff Hips And Joints</h2>
          <p>Most owners put slow mornings down to age. Diet can play a part too: <strong><u>a shortage of omega-3s</u></strong>. Most kibble is heavy in omega-6s but light in <strong>omega-3s, the fats that help joints keep inflammation in check</strong>.</p>
          <p>Slow mornings are only one sign. Here are some others.</p>
        </section>

        <section className={s.screen}>
          <h2>What Are The Signs Your Dog&apos;s Joints Need Help?</h2>
          <p>Here is what to look for:</p>
          <ul className={s.checks}>
            {SIGNS.map((sign) => <li key={sign}>{sign}</li>)}
          </ul>
        </section>

        <section className={`${s.screen} ${s.sunk} ${s.fit}`}>
          <h2>Feed Your Dog&apos;s Joints From The Inside With Friday Zoomies Pure Omega Salmon Oil</h2>
          <Loop video="easy-daily" />
          <p>The good news is that you don&apos;t need to change their food. Pump it over dinner to add the omega-3s most kibble runs short on.</p>
          <p>Zero junk fillers, ever.</p>
        </section>

        <section className={s.screen}>
          <h2>Be Consistent: Omega-3s Build Up With Daily Use</h2>
          <JointCompareTable />
          <ul className={`${s.checks} ${s.box}`}>
            <li>One serving a day</li>
            <li>Easier mornings start in the bowl</li>
            <li>Dosed by your dog&apos;s weight</li>
          </ul>
        </section>

        <section className={`${s.screen} ${s.sunk}`}>
          <h2>Vet-reviewed...</h2>
          <Image src={`${ART}/joint/vet-quote-v2.jpg`} alt="Dr. Marcus Reed, DVM: If your dog's slowing down on walks or hesitating at the stairs, omega-3s are one of the few joint supplements with real research behind them. EPA and DHA help calm the inflammation that makes stiff joints ache. Give it 8 to 12 weeks and you should start seeing the difference." width={1098} height={1106} className={s.art} />
        </section>

        <section className={s.screen}>
          <h2>Join The Dog Owners Choosing Friday Zoomies</h2>
          <Image src={`${ART}/joint/reviews-v3.jpg`} alt="Mark M.: She jumped back on the couch for the first time in months. Stacy F.: I'm amazed he's not so stiff he gets up anymore. Margaret M.: He's started taking the stairs again we couldn't believe it. Rated 4.8 out of 5 from 662 dog parent reviews." width={1040} height={1040} className={s.art} />
        </section>

        <section ref={quiz} className={`${s.screen} ${s.sunk} ${s.quiz}`}>
          <h2>{weighed ? "Is your dog slow to get up, stiff after rest or avoiding stairs?" : "How much does your dog weigh?"}</h2>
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
