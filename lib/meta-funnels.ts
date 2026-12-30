/**
 * Which Meta dataset a page reports to.
 *
 * Three funnels, three products, three audiences, and a pixel each. A page belongs to
 * exactly one, so an event never lands in two datasets and no funnel's attribution is
 * polluted by another's traffic.
 */
export type Funnel = "energy" | "aging" | "reds" | "revitalize" | "calm" | "brain" | "itch" | "default";

/* Energy is the Even Energy product page with its checkout plus the energy quiz.
   Aging is the collagen quiz plus the /aging advertorials that feed it. Anything
   else, which today means the diet quiz, the Metabolic Morning Blend pages and the
   cortisol skin quiz at /quiz/cortisol, stays on the original dataset. /quiz/cortisol
   is left unrouted on purpose: same cortisol angle and the same audience as the diet
   quiz, so it should keep learning from that one pool rather than start a new one. Matching is on the whole segment: a loose prefix on
   "/quiz/aging" would also swallow a future "/quiz/aging-something-else". */
const PATHS: [Funnel, string[]][] = [
  ["energy", ["/products/even-energy", "/quiz/energy"]],
  ["aging", ["/quiz/aging", "/aging"]],
  ["reds", ["/products/daily-reds"]],
  ["revitalize", ["/products/revitalize", "/revitalize"]],
  ["calm", ["/products/anytime-calm", "/quiz/calm"]],
  /* Brain & Memory Power Boost, product page and its own quiz funnel. This does not
     touch /products/brain (Clear Mind, SC-27): that path has no "/" right after
     "brain", so the prefix check below never matches it against this entry. */
  ["brain", ["/products/brain-memory", "/quiz/brain"]],
  /* The shared dog-supplement dataset: SC-01 Daily Chews (itch) and SC-02 Hip &
     Joint Chews (joint) are different quizzes but the same audience (dog owners)
     and the same pixel, so /quiz/joint reports into the "itch" dataset on purpose
     rather than getting a cold dataset of its own. Neither has a product page of
     its own yet. */
  /* /dih-quiz is the product quiz for the salmon oil, an ad landing page that ends on the itch
     funnel's plans page, so it reports to the same dog-supplement dataset as the rest of the
     funnel. Left unrouted it would fall to "default", the diet and cortisol dataset. */
  ["itch", ["/quiz/itch", "/quiz/itch-old", "/quiz/joint", "/dih-quiz", "/plc-quiz", "/products/itch", "/checkout/itch", "/itch"]],
];

export function funnelForPath(pathname: string): Funnel {
  for (const [funnel, paths] of PATHS)
    if (paths.some((p) => pathname === p || pathname.startsWith(p + "/"))) return funnel;
  return "default";
}

/* Both are read statically so Next can inline them into the client bundle. A
   NEXT_PUBLIC_* value reached through a computed key is not replaced at build
   time and arrives as undefined in the browser. */
export const PIXEL_IDS: Record<Funnel, string | undefined> = {
  energy: process.env.NEXT_PUBLIC_META_PIXEL_ID_ENERGY,
  aging: process.env.NEXT_PUBLIC_META_PIXEL_ID_AGING,
  /* No pixel of its own yet. Until one is set, Daily Reds reports nowhere rather than
     into the weight loss dataset, which is where an unrouted path would otherwise land
     and quietly poison that funnel's attribution. */
  reds: process.env.NEXT_PUBLIC_META_PIXEL_ID_REDS,
  /* SC-25 reports into the original cortisol dataset, the one the diet quiz and
     Metabolic Morning Blend already run on, rather than a dataset of its own. Same
     audience and the same cortisol angle, so the pixel keeps learning from one pool
     instead of starting cold. Named rather than left to fall through to "default", so
     the choice is visible here and a later split is one line. */
  revitalize: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  calm: process.env.NEXT_PUBLIC_META_PIXEL_ID_CALM,
  brain: process.env.NEXT_PUBLIC_META_PIXEL_ID_BRAIN,
  itch: process.env.NEXT_PUBLIC_META_PIXEL_ID_ITCH,
  default: process.env.NEXT_PUBLIC_META_PIXEL_ID,
};
