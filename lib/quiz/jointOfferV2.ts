/**
 * The /quiz/itch/v2/results/plans page's copy: the same page as the live one, with the
 * product renamed to Pure Omega Salmon Oil. Everything not overridden here (images, plan
 * structure, offer, FDA footer) comes from the live FZ_PLANS_CONTENT unchanged.
 *
 * The 99.8% salmon oil, 0.2% mixed tocopherols, 20% EPA and DHA and the dosing (1 pump
 * up to 40 lbs, 2 pumps over) are the same placeholders as the salmon oil images, until
 * a supplier spec sheet confirms them.
 */
import type { PlansContent } from "./plansContent";
import { FZ_PLANS_CONTENT } from "./fridayzoomiesOffer";
import { OIL_SAVE_PCT } from "./fzPlans";

export const FZ_OIL_NAME = "Pure Omega Salmon Oil";
const PLANS_DIR = "/quiz/fridayzoomies/plans";

export const FZ_PLANS_CONTENT_V2: PlansContent = {
  ...FZ_PLANS_CONTENT,
  productName: FZ_OIL_NAME,
  /* $25 today against the $58 rebill price: 57% off, rounded to a whole percent. */
  offer: { ...FZ_PLANS_CONTENT.offer, badge: `Save ${OIL_SAVE_PCT}%`, seasonal: true },
  hero: {
    ...FZ_PLANS_CONTENT.hero,
    title: "Fight stiff hips and joint pain!",
    underline: "stiff hips",
    points: [
      "82% Of Arthritic Dogs Improved Within 90 Days",
      "Over 250mg Omega-3s In Every Serving",
      "Backed By The #1 Studied Nutrient",
    ],
  },
  /* Timings and figures come from studies of omega-3 food in arthritic dogs (Stoeckel 2011,
     Roush 2010), fed at higher doses than a pump of this oil. They are not results for this bottle. */
  quickBenefits: [
    { lead: "Omega-3s start working their way in within ", strong: "1 week" },
    { lead: "Study dogs got up easier by ", strong: "6 weeks" },
    { lead: "Study dogs hurt less by ", strong: "12 weeks" },
    { lead: "No steroids, no pills, just ", strong: "100% natural omega-3 oil" },
  ],
  pillars: FZ_PLANS_CONTENT.pillars.map((p) => ({
    ...p,
    ...(p.slug === "less-itching"
      ? { title: "No more dreading the mornings", illustration: "/quiz/fridayzoomies/joint/pillar-getup.webp", body: "Stiff joints hurt most after rest. In a study of 127 arthritic dogs, owners saw easier getting up and more play within weeks." }
      : p.slug === "healthier-coat"
        ? { title: "Real relief for sore hips and knees", illustration: "/quiz/fridayzoomies/joint/pillar-stand.webp", body: "In a trial of 78 dogs, omega-3s crushed placebo on pain scores, with limping and joint scores greatly improved within 12 weeks." }
        : { title: "Back to the walks they love", illustration: "/quiz/fridayzoomies/joint/pillar-walk.webp", body: "Studies repeatedly show that the benefits are long lasting, and improve over time with consistent use." }),
  })),
  /* Text is as supplied. Photos are the page's placeholders, and no badge: these names are
     not in the Stripe customer list. */
  reviews: [
    { name: "Davon R.", title: "A huge difference for all 3 dogs", body: "Has made a huge difference to all 3 of our dogs. Less allergies, better skin and hair, and our senior has noticeable difference in his arthritis. We have spent so much money over the years on much more expensive products and I could kick myself because this one does it all." },
    { name: "Samantha D.", title: "She got her mojo back", body: "One of my dogs love this I give it to her every morning and for some reason, she has really gotten her mojo back. Her joints seem to be doing really well." },
    { name: "Nicole O.", title: "More energetic and playful", body: "After just a few weeks of using it, I've noticed a significant improvement. She's been more energetic and playful, which I believe is due to the omega-3 fatty acids that support joint health and overall well-being." },
  ].map((r, i) => ({ ...r, photo: FZ_PLANS_CONTENT.reviews[i].photo, verified: false })),
  ingredientsTitle: `The science behind ${FZ_OIL_NAME}`,
  ingredients: [
    {
      slug: "salmon-oil",
      title: "Salmon oil (99.8%)",
      image: `${PLANS_DIR}/ing-omega3.webp`,
      points: [
        ["A source of omega-3s (EPA and DHA)", "EPA and DHA support the skin barrier and a healthy inflammatory response, for less dry, itchy skin and a shinier coat. They make up about 20% of the oil."],
        ["100% natural, nothing artificial", "Pure salmon oil is the whole formula, with no fillers, no chicken and no beef."],
      ],
    },
    {
      slug: "mixed-tocopherols",
      title: "Mixed tocopherols (0.2%)",
      image: `${PLANS_DIR}/ing-vitamin-e.webp`,
      points: [["Natural vitamin E", "Keeps the oil fresh by slowing oxidation, so every pump is as good as the first."]],
    },
  ],
  howItWorks: [
    {
      ...FZ_PLANS_CONTENT.howItWorks[0],
      title: "1. Pump over their food",
      body: "Even the picky eaters love the taste.",
      illustration: `${PLANS_DIR}/how-pump.webp`,
    },
    {
      ...FZ_PLANS_CONTENT.howItWorks[1],
      title: "2. Give it daily for lasting relief",
      body: "{pumps} the root cause from within.", // {pumps} is filled in by FridayZoomiesPlansV2 from the dog size
      illustration: `${PLANS_DIR}/how-daily.webp`,
    },
    {
      ...FZ_PLANS_CONTENT.howItWorks[2],
      body: "Less stiffness, easier mornings and longer walks with your dog.",
    },
  ],
  comparison: [
    "Calms itchy, irritated skin",
    "Omega-3s from 100% natural salmon oil",
    "Just 2 ingredients, no fillers",
    "A softer, shinier coat",
    "Dosed to your dog's weight",
    "All natural, no steroids",
    "90 day money back guarantee",
    "Free shipping on your first order",
  ],
  comparisonNote: "Compared to typical generic hip & joint chews",
  comparisonImage: `${PLANS_DIR}/comparison-oil.webp`,
  usaLabel: "Friday Zoomies is based in the USA",
  faqs: FZ_PLANS_CONTENT.faqs.map((f) => {
    const t = f.title;
    if (t.startsWith("How do I give"))
      return { title: `How do I give ${FZ_OIL_NAME}?`, body: "Pump it over their food once a day. Dogs up to 40 lbs get 1 pump, bigger dogs get 2. Give half for the first week, then the full amount. Check with your vet before giving more." };
    if (t.startsWith("Does it contain"))
      return { title: t, body: "It is 100% natural salmon oil with natural vitamin E, with no chicken, beef, corn, wheat or soy. It does contain fish, so check with your vet first if your dog has a known fish allergy." };
    if (t.startsWith("What is the formulation"))
      return { title: t, body: "Two ingredients: salmon oil (99.8%) and mixed tocopherols (0.2%), a natural vitamin E that keeps the oil fresh. The omega-3s EPA and DHA make up about 20% of the oil." };
    if (t.startsWith("Where should I store"))
      return { title: t, body: "Somewhere cool and dark with the pump closed. Not the windowsill. The fridge is fine, though the oil may thicken a little." };
    if (t.startsWith("How soon"))
      return { title: t, body: "Omega-3s start building up in the first week. Most owners notice a change in the first month, such as getting up more easily. The best results come after at least 3 to 6 months of daily use." };
    if (t.startsWith("Which dogs is this for"))
      return { title: t, body: "Adult and senior dogs of any size, especially ones who are slow to get up, hesitate at stairs or cut walks short. A sudden limp or a dog that will not put weight on a leg needs a vet first." };
    return f;
  }),
};
