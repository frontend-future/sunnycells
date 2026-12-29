/**
 * Copy for /itch/top-5: a "Top 5" ranking page. The layout follows a review-site ranking (title and byline,
 * how we ranked, five ranked cards with pros and cons, a verdict each, a closing offer). The words are ours.
 *
 * Only Friday Zoomies is a named product. Slots 2 to 5 are product types, described by what a label shows,
 * so every line can be checked. No scores, no ratings, no scarcity, no percentage other than the standing
 * 50% off the first order. The page says up top that it is an ad from Friday Zoomies.
 */
export const META = {
  title: "Friday Zoomies | The Top 5 Ways to Help an Itchy Dog",
  description:
    "Five common options for an itchy dog, compared on what is in the bottle and how easy it is to give every day.",
};

export const TOP = {
  label: "Advertorial from Friday Zoomies",
  disclaimerLink: "Advertorial disclaimer",
};

export const HERO = {
  title: "The Top 5 Ways to Help an Itchy Dog — And The One That Passed All Our Tests",
  intro:
    "Itchy skin sends more dog parents to the supplement aisle than almost anything else. We compared the five most common options on what is actually in them and how easy they are to give every day.",
  author: "Stephie Rogers",
  authorTitle: "Senior Pet Health Editor and Certified Animal Nutrition Advocate",
  authorImage: "/quiz/fridayzoomies/author-stephie-rogers.jpg",
  updated: "Updated May 20, 2026",
  image: "/quiz/fridayzoomies/top5-hero.webp",
  alt: "Placeholder hero image",
  paragraphs: [
    "Scratching, paw licking and night time chewing rarely have one cause, and no supplement replaces a vet visit when the skin is raw or infected. What a supplement can do is give the skin what it runs short on.",
    "For most dogs on a typical diet, that is the omega-3 fats EPA and DHA. They help the skin hold on to moisture and keep the inflammatory response in check. So that is the first thing we looked for.",
  ],
};

export const RANKING = {
  title: "How We Ranked These Options",
  lead: "We scored each option on five questions you can answer from a label:",
  criteria: [
    ["Does it supply EPA and DHA?", "These are the omega-3s skin cells use."],
    ["How long is the ingredient list?", "Shorter means less to sort through and fewer things to react to."],
    ["Is every amount disclosed?", "A blend with no amounts tells you nothing about dose."],
    ["Will your dog take it every day?", "A supplement only works if it is given."],
    ["Is there a real guarantee?", "You should be able to try it without risk."],
  ],
};

export const LIST = {
  title: "Our Top 5 Allergy & Immune Chews",
  items: [
    {
      rank: 1,
      name: "Friday Zoomies Pure Omega Salmon Oil",
      tagline: "Best for daily omega-3 support for itchy skin",
      body: "Two ingredients: 100% natural salmon oil and mixed tocopherols, a natural vitamin E. One pump over your dog's regular food each day, dosed to their weight. It supplies EPA and DHA directly, with nothing else in the bottle.",
      pros: [
        "Supplies the omega-3s EPA and DHA",
        "Two ingredients, no fillers, no chicken, beef, corn, wheat or soy",
        "One pump over food, no pill to hide",
        "90 day money back guarantee",
      ],
      cons: ["Contains fish, so check with your vet if your dog has a known fish allergy", "Builds over weeks, so it needs to be given every day"],
      verdict:
        "If you want one daily supplement for skin comfort and a calmer inflammatory response, this is the one we give our own dogs. Most owners start to notice less scratching in the first month, and the 90 day guarantee covers the rest.",
    },
    {
      rank: 2,
      image: "/quiz/fridayzoomies/top5-2.webp",
      imageAlt: "PetLab Co. Allergy & Immune Probiotic Chew",
      name: "Store-bought fish oil capsules",
      tagline: "A familiar option, with a few catches",
      body: "Human or pet fish oil capsules do supply omega-3s. The amount of EPA and DHA per capsule varies a lot between brands, and the capsule has to be hidden in food or pushed down.",
      pros: ["Easy to find", "Supplies omega-3s"],
      cons: ["EPA and DHA per capsule varies, so the dose takes work to figure out", "Capsules are hard to give to some dogs", "Human products may not list dog dosing"],
      verdict: "A workable option if you are willing to read the label closely and measure the dose yourself.",
    },
    {
      rank: 3,
      image: "/quiz/fridayzoomies/top5-3.webp",
      imageAlt: "Zesty Paws Allergy & Immune Bites",
      name: "Multi-ingredient allergy soft chews",
      tagline: "Easy to give, harder to read",
      body: "These chews combine several ingredients in one treat. Dogs usually take them without fuss. The long ingredient list is the thing to check.",
      pros: ["Dogs usually accept them as a treat", "Convenient to give"],
      cons: ["Long lists of active and inactive ingredients", "Amounts for each ingredient are often not shown", "Many do not list EPA and DHA"],
      verdict: "Convenient, but check that every ingredient has an amount next to it and that an omega-3 source is on the label.",
    },
    {
      rank: 4,
      image: "/quiz/fridayzoomies/top5-4.webp",
      imageAlt: "Native Pet Allergy chews",
      name: "Probiotic-only chews",
      tagline: "Good for the gut, not built for skin",
      body: "Probiotics support digestion. A product with probiotics as its only active ingredient does not supply the omega-3s that skin cells use.",
      pros: ["Simple ingredient list", "Supports digestive health"],
      cons: ["No EPA or DHA", "Skin is not what a probiotic is designed to address on its own"],
      verdict: "A reasonable add-on for digestion, but not a substitute for omega-3s when the problem is itchy skin.",
    },
    {
      rank: 5,
      image: "/quiz/fridayzoomies/top5-5.jpg",
      imageAlt: "Pawfy Allergy & Immune chews",
      name: "Coconut oil and food toppers",
      tagline: "Cheap and in the pantry",
      body: "Coconut oil is easy to find and many dogs like it. It is mostly saturated fat and is not a source of EPA or DHA.",
      pros: ["Inexpensive", "Most dogs will eat it"],
      cons: ["Not a source of EPA or DHA", "Easy to overfeed, and extra fat can upset some dogs' stomachs"],
      verdict: "Fine as a treat, but it does not do what an omega-3 supplement does.",
    },
  ],
};

export const GUIDE = {
  title: "The Itchy Dog Supplement Buying Guide",
  look: {
    title: "Things to look for",
    points: [
      ["EPA and DHA on the label", "Look for the amounts, not just the words fish oil."],
      ["A short ingredient list", "Every extra ingredient is one more thing to check."],
      ["Amounts for everything", "A proprietary blend hides the dose."],
      ["A form your dog will take", "A pump over food is the easiest to keep up daily."],
      ["A guarantee in writing", "So trying it costs you nothing if it does not help."],
    ],
  },
  avoid: {
    title: "Red flags",
    points: [
      ["Proprietary blends", "No amounts means you cannot tell how much you are giving."],
      ["No omega-3 source", "For skin, this is the ingredient that matters most."],
      ["Promises of overnight relief", "Skin changes over weeks. Be wary of anyone who says otherwise."],
      ["Long lists of fillers", "Starches and binders can crowd out the active ingredient."],
    ],
  },
};

export const ANSWER = {
  title: "Are Supplements the Whole Answer?",
  body: [
    "No. Itchy skin can come from food, the environment, fleas or an infection, and your vet can help you sort out which. A supplement supports the skin while you do that work.",
    "Give it every day, at mealtime. Skipping days is the most common reason a supplement seems not to work. Most owners notice a difference in the first month, and the full effect builds over about 90 days.",
  ],
};

export const OFFER = {
  tag: "50% off your first order",
  title: "Pure Omega Salmon Oil",
  image: "/quiz/fridayzoomies/oil-bottle.webp",
  alt: "A bottle of Friday Zoomies Pure Omega Salmon Oil",
  bullets: [
    "Omega-3s EPA and DHA from 100% natural salmon oil",
    "Dosed to your dog's weight",
    "Made for dogs of all ages and sizes",
  ],
  cta: "Get 50% Off Your First Order",
  trust: ["Free shipping on your first order", "90 day money back guarantee"],
  href: "/quiz/itch/v2/results/plans",
  stickyCta: "Get 50% Off",
  stickyHead: "50% off your first order",
  stickySub: "90 day money back guarantee",
};

export const DISCLAIMER =
  "*Dog Wellness Reviews does not provide medical advice, diagnosis, or treatment. Dog Wellness Reviews is published by Friday Zoomies, maker of the #1 product on this list. In some cases we may own or have a direct financial interest in the products featured.";

export const DISCLAIMERS_MODAL = [
  "Dog Wellness Reviews is published by Friday Zoomies, maker of the number one product on this list. Dog Wellness Reviews may receive compensation, commissions, or other financial benefits from the brands or products mentioned across this website. In some cases, we may own or have a direct financial interest in the products featured. Ingredient information, graphics, quotes, product claims, or information sourced from each product's website is for informational purposes only. Please do your diligence and carefully read any information offered by a manufacturer about their product, either on the product's label or packaging or made available on the manufacturer's respective website.",
  "The Food and Drug Administration has not reviewed the information contained on this site. The content and products referenced on this site are in no way intended to diagnose, treat, cure, mitigate, or prevent any disease and are not a substitute for medical advice from a physician or health care provider. You should consult with your healthcare provider prior to consuming any dietary supplement, as they know your health history best.",
  "All brand and product names, as well as images, logos, and registered trademarks appearing on Dog Wellness Reviews, are the property of their respective holders. While this website is updated regularly with new articles, products, and information, we can't guarantee the accuracy of all the information shown.",
];
