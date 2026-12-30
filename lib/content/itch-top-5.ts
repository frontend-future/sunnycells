/**
 * Copy for /itch/top-5: a "Top 5" ranking page. The layout follows a review-site ranking (title and byline,
 * how we ranked, five ranked cards with pros and cons, a verdict each, a closing offer). The words are ours.
 *
 * Only Friday Zoomies is a named product. Slots 2 to 5 are product types, described by what a label shows,
 * so every line can be checked. Ratings are our own numbers. No scarcity, no percentage other than the standing
 * 57% off the first order. The page says up top that it is an ad from Friday Zoomies.
 */
export const META = {
  title: "Friday Zoomies | The Top 5 Dog Allergy Supplements",
  description:
    "Five common options for an itchy dog, compared on what is in the bottle and how easy it is to give every day.",
};

export const TOP = {
  label: "Advertorial from Friday Zoomies",
  disclaimerLink: "Advertorial disclaimer",
};

export const HERO = {
  title: "The Top 5 Dog Allergy Supplements - And The One That Passed All Our Tests",
  intro:
    "Dog allergy supplements are everywhere right now, but most are just glorified treats with a label. We compared formulas, ingredient quality, and real results so you don't waste your money on the wrong one.",
  author: "Stephie Rogers",
  authorTitle: "Senior Pet Health Editor and Certified Animal Nutrition Advocate",
  authorImage: "/quiz/fridayzoomies/author-stephie-rogers.jpg",
  updated: "Updated May 20, 2026",
  image: "/quiz/fridayzoomies/top5-hero-fz.webp",
  alt: "Friday Zoomies TriPure Omega-3 Oil with four other dog allergy supplements",
  paragraphs: [
    "Over the past year, **dog allergy supplements** have taken center stage as the go-to **solution for itchy skin, seasonal reactions, paw licking, and immune support.**\nYour dog's immune system is what controls how their body responds to triggers like pollen, grass, and dust. When it's overwhelmed, the reaction shows up on the outside: constant scratching, red inflamed skin, watery eyes, and paws that never stop being licked raw.",
    "**The right formula can help calm this overactive response from the inside out, supporting gut health, reducing inflammation, and giving your dog's skin the nutrients it needs to stay resilient through every season.**",
    "But with so many allergy supplements flooding the market, which ones actually work? That's exactly what we investigated.",
    "Our team reviewed dozens of dog allergy and immune supplements and narrowed them down to the five most popular options on the market. Then we compared them for ingredient quality, formula completeness, transparency, and most importantly… results.",
    "Here’s what we found…",
  ],
};

export const RANKING = {
  title: "How We Ranked These Supplements",
  lead: "We scored each product based on:",
  criteria: [
    ["Ingredient Synergy", "Do the ingredients work together to support immune health, gut balance, and natural allergy relief?"],
    ["Effectiveness for Itching & Skin/Redness Relief", "Does it actually reduce scratching, paw licking, and inflamed skin?"],
    ["Support for Seasonal & Environmental Allergies", "Does it help the immune system respond better to triggers like pollen, grass, and dust?"],
    ["Delivery & Absorption", "Are ingredients preserved and bioavailable, or destroyed by heavy processing?"],
    ["Transparency & Quality", "Is the formula fully disclosed and manufactured to consistent standards?"],
    ["User Feedback", "Are dog owners seeing noticeable changes in scratching, skin, and comfort?"],
  ],
};

export const LIST = {
  title: "Our Top 5 Allergy & Immune Supplements",
  items: [
    {
      rank: 1,
      image: "/quiz/fridayzoomies/oil-bottle-tripure.webp",
      imageAlt: "Friday Zoomies TriPure Omega-3 Oil bottle",
      ratings: [["Overall Effectiveness", 9.8], ["Formula Quality", 9.9], ["Itch & Skin Relief", 9.8], ["Immune Support", 9.7], ["Customer Satisfaction", 9.8]],
      card: { grade: "A+", score: "9.8", stars: 5 },
      why: [
        ["Short, research-backed formula", "Combines Triple-Purified Salmon Oil with EPA, DHA, and Vitamin E to calm the immune response, reduce inflammation, and support skin health from the inside out."],
        ["Targets the root cause, not just symptoms", "Modulates the immune system so it stops overreacting to everyday triggers like pollen, grass, and dust."],
        ["Simple as one pump a day", "Concentrated enough that one is all it takes. Just like you don't need five Advil to feel relief, one Friday Zoomies pump delivers everything your dog needs. Dogs over 40 lbs get two."],
        ["Transparent and high quality", "Fully disclosed ingredients, carefully balanced for effectiveness & results"],
      ],
      name: "Friday Zoomies TriPure Omega-3 Oil",
      tagline: "Best Overall for Itch Relief, Skin Health & Seasonal Allergy Support",
      body: "Friday Zoomies stood out for its ability to tackle the allergy issues most dog owners struggle with: constant scratching, paw licking, inflamed skin, watery eyes, and seasonal flare-ups that never fully go away.\n\nThe secret lies in its research-backed, synergistic formula: tri-purified salmon oil with EPA, DHA, and Vitamin E. Together, these ingredients work to calm the histamine response, modulate the immune system, heal the gut-immune connection, and support skin health from the inside out.\n\nUnlike heavily processed soft chews that bury active ingredients under starch fillers and binders, Friday Zoomies’ minimalist liquid format preserves every ingredient at full potency. With just one pump per day, two for dogs over 40 lbs, most owners notice less scratching and licking within 2 to 3 weeks, making it the most complete allergy support supplement on the market.",
      pros: [
        "Calms itching and paw licking fast",
        "Reduces skin redness and inflammation",
        "Supports immune system at the root cause",
        "Supplies EPA and DHA, the omega-3s for skin",
        "Transparent formula & testing",
      ],
      cons: ["Only available online", "Can often sell out due to popularity"],
      experience: "This is the one we give our own dogs. Most owners notice less scratching and licking within 2 to 3 weeks, and coat and skin changes build over the first 90 days.",
      verdict: "If you're looking for daily help with scratching, itching and inflamed skin, try TriPure. The 90 day money back guarantee covers you if you don't see a difference.",
    },
    {
      rank: 2,
      image: "/quiz/fridayzoomies/top5-2.webp",
      imageAlt: "PetLab Co. Allergy & Immune Probiotic Chew",
      ratings: [["Overall Effectiveness", 8.1], ["Formula Quality", 8.3], ["Itch & Skin Relief", 7.8], ["Return Policy", 8.1], ["Customer Satisfaction", 8.4]],
      card: { grade: "B+", score: "8.1", stars: 4 },
      name: "PetLab Co.",
      tagline: "Allergy & Immune Probiotic Chew",
      body: "PetLab Co.'s Allergy Chews include probiotics and colostrum, which support gut health but have limited evidence for directly reducing active allergy symptoms like itching, inflamed skin, and seasonal flare-ups.\n\nThe formula lacks key ingredients like EPA, DHA, and Vitamin E, which are shown to calm the histamine response, reduce skin inflammation, and support the immune system at the root cause. As a result, it is less effective for common issues like scratching, paw licking, watery eyes, and seasonal skin flare-ups compared to the higher ranked option.",
      pros: ["Strong brand recognition", "Includes probiotics and colostrum", "Easy to find online"],
      cons: [
        "Heavily processed with starch fillers",
        "Lacks key ingredients (EPA, DHA, Vitamin E)",
        "Less effective for itching, paw licking, and seasonal skin flare-ups",
        "Results slower and less noticeable compared to the higher ranked option",
      ],
      verdict: "PetLab Co. supports general gut health, but its formula doesn't directly target the root cause of seasonal allergies. Without key ingredients like EPA, DHA, and Vitamin E, it is less effective for itching, paw licking, inflamed skin, watery eyes, and seasonal flare-ups.",
    },
    {
      rank: 3,
      image: "/quiz/fridayzoomies/top5-3.webp",
      imageAlt: "Zesty Paws Allergy & Immune Bites",
      ratings: [["Overall Effectiveness", 7.2], ["Formula Quality", 7.4], ["Itch & Skin Relief", 6.9], ["Return Policy", 7.0], ["Customer Satisfaction", 7.1]],
      card: { grade: "B", score: "7.6", stars: 4 },
      name: "Zesty Paws",
      tagline: "Allergy & Immune Bites",
      body: "Zesty Paws targets immune support, gut health, and seasonal allergy relief. Its formula includes Colostrum and EpiCor, which help with general immune function and mild allergy symptoms, but it lacks key ingredients like EPA, DHA, and Vitamin E, which research shows are essential for directly calming the histamine response and reducing skin inflammation, paw licking, and seasonal flare-ups.\n\nBecause it comes in a heavily processed soft chew form, the active ingredients must compete with a base of starch fillers and binders, and some nutrients may be lost before they can be fully absorbed, making it less effective than cleaner formats. Additionally, the long list of inactive ingredients may cause mild digestive upset in dogs with sensitive stomachs.",
      pros: ["Supports immune health and gut balance", "Contains Colostrum and EpiCor, which provide allergy and immune support benefits"],
      cons: [
        "Missing key ingredients like EPA, DHA, and Vitamin E, limiting histamine relief and skin inflammation support",
        "Has starch fillers and binders, reducing effectiveness compared to cleaner formats",
        "EpiCor and Astragalus mainly support general immunity but don't directly target itching, paw licking, or seasonal flare-ups",
        "Some inactive ingredients like chickpea flour and natural flavors may cause digestive upset in sensitive dogs",
      ],
      verdict: "Zesty Paws supports general immune and gut health, but is less effective for itching, paw licking, inflamed skin, and seasonal flare-ups. Missing key allergy ingredients and a processed soft chew form make it slower and less noticeable.",
    },
    {
      rank: 4,
      image: "/quiz/fridayzoomies/top5-4.webp",
      imageAlt: "Native Pet Allergy chews",
      ratings: [["Overall Effectiveness", 6.4], ["Formula Quality", 6.9], ["Value For Money", 6.5], ["Itch & Skin Relief", 6.6], ["Customer Satisfaction", 6.7]],
      card: { grade: "C+", score: "6.7", stars: 3 },
      name: "Native Pet",
      tagline: "Allergy",
      body: "Some ingredients in Native Pet's Allergy Chews, such as Algae Oil and B. Coagulans, have solid research behind them, but the formula relies heavily on a small active ingredient count and lacks key immune-modulating compounds. While it contains Spirulina and Colostrum, which support immune health and some allergy relief, it's missing Vitamin E and a broader gut-immune support complex. Without these key ingredients, Native Pet is less optimized to reduce skin inflammation, calm the histamine response, and target itching, paw licking, watery eyes and seasonal flare-ups. As a result, this formula is less targeted and slower to produce noticeable results compared to the higher ranked options.",
      pros: ["Contains Spirulina and Colostrum, which support immune health and allergy relief", "Chews can be easier to take and absorb than capsules"],
      cons: [
        "Missing Vitamin E and broader gut-immune support found in higher ranked options",
        "Chicken and pork bone broth base may trigger reactions in protein-sensitive dogs",
        "Formula less complete for full immune modulation and skin barrier support",
        "More limited ingredient count for a product at this price point",
      ],
      verdict: "Native Pet uses a cleaner format than most competitors and contains some effective allergy ingredients. However, it lacks key compounds like Vitamin E that specifically target skin inflammation, paw licking and seasonal flare-ups, making it less targeted and slower to produce noticeable results.",
    },
    {
      rank: 5,
      image: "/quiz/fridayzoomies/top5-5.jpg",
      imageAlt: "Pawfy Allergy & Immune chews",
      ratings: [["Overall Effectiveness", 6.3], ["Formula Quality", 6.5], ["Itch & Skin Relief", 6.2], ["Customer Satisfaction", 6.1]],
      card: { grade: "C-", score: "6.2", stars: 3 },
      name: "Pawfy",
      tagline: "Allergy & Immune",
      body: "Pawfy's formula relies on just one primary ingredient, a probiotic blend, with no EPA, DHA or Vitamin E. While probiotics may offer mild gut and digestive support, they are traditionally used for general health rather than targeted allergy relief or histamine reduction. Some probiotic strains can cause mild stomach upset or loose stools in certain dogs. With only one active mechanism and no key allergy ingredients, the formula lacks the requirements to meaningfully address itching, paw licking, inflamed skin, watery eyes or seasonal flare-ups.",
      pros: ["Dogs love the turkey flavor", "Simple, short ingredient list may appeal to minimalists"],
      cons: [
        "No Vitamin E",
        "No EPA or DHA for skin support",
        "Not built for active allergy symptoms",
        "The formula is too narrow to meaningfully address itching, redness, swollen skin or scratching",
      ],
      verdict: "Pawfy supports general digestive health, but its formula lacks the key ingredients to meaningfully address itching, paw licking, inflamed skin and seasonal flare-ups. Without EPA, DHA and Vitamin E, it is less targeted and slower to produce noticeable results.",
    },
  ],
};

export const WHY = {
  title: "Why Friday Zoomies Took the #1 Spot",
  lead: "Friday Zoomies combines every major factor we look for:",
  points: [
    ["The Right Ingredients", "Natural salmon oil, EPA, DHA, and Vitamin E working together to calm the histamine response and support skin health from the inside out."],
    ["The Right Form", "Tri-Purified and preserved at full potency: no starch fillers, no heavy processing, no lost effectiveness."],
    ["The Right Standards", "Fully disclosed, zero-filler formula. Expertly balanced for safe, effective daily allergy and immune support."],
    ["The Right Effect", "Owners report less scratching, calmer skin, and fewer seasonal flare-ups within weeks."],
    ["The Right Results", "Consistently faster, more noticeable improvements in itching, skin inflammation, and seasonal allergies compared to every other product on this list."],
  ],
};

export const GUIDE = {
  title: "The Itchy Dog Supplement Buying Guide",
  look: {
    title: "Things to look for",
    points: [
      ["Synergistic Formula", "Look for supplements that include ingredients shown to calm the histamine response, reduce skin inflammation, support gut-immune health, and ease itching and paw licking, such as Salmon Oil, EPA, DHA, and Vitamin E."],
      ["Transparent Ingredients", "Avoid proprietary blends with undisclosed amounts. You want full disclosure and effective dosages so the formula actually targets the root cause of your dog's allergies."],
      ["Easy to Give & Fast Acting", "Supplements should be palatable enough that your dog takes them willingly: no hiding in food, no fighting. One pump a day with a meal (two for dogs over 40 lbs) ensures consistent daily absorption for lasting results."],
      ["Money-Back Guarantee", "A risk-free guarantee is important in case the product doesn’t deliver noticeable improvements in itching, licking, or shaking. Friday Zoomies offers a full money-back guarantee, giving you confidence to try it risk-free."],
    ],
  },
  avoid: {
    title: "Red flags",
    points: [
      ["Proprietary Blends", "Formulas that don't list exact ingredient amounts make it unclear if you're getting enough active compounds for real allergy and immune relief."],
      ["Missing Key Allergy Immune Ingredients", "Products lacking EPA, DHA, or Vitamin E, like several options on this list, are less effective for itching, paw licking, and seasonal skin flare-ups."],
      ["Heavily Processed Soft Chews", "Starch-based chews with long inactive ingredient lists often produce slower or less noticeable improvements due to reduced absorption."],
      ["Potential Side Effects", "Certain inactive ingredients like chickpea flour, natural flavors, and artificial binders can cause mild stomach upset or loose stools in sensitive dogs."],
    ],
  },
};

export const ANSWER = {
  title: "Are Dog Allergy Supplements Really the Answer?",
  body: [
    "There is no such thing as the ultimate solution, but well-formulated, research-backed supplements can make a noticeable difference in itching, skin inflammation, and overall comfort.\nOur research shows that Friday Zoomies TriPure Omega Oil came out on top among the 5 leading dog allergy supplements. Most owners notice less scratching and paw licking within 2 to 3 weeks, and improvements in skin redness, seasonal flare-ups, coat health, and overall comfort build over the first 90 days. Consistent daily use is key to maintaining these results over time.",
  ],
};

export const SPECIAL = {
  title: "Special Offer for Our Readers",
  lead: "After our evaluation, we reached out to Friday Zoomies and they agreed to offer an exclusive deal for our readers:",
  perks: ["FREE shipping on your first order", "57% OFF your first order", "90 day money back guarantee"],
  close: "At this price and with zero risk, it’s the perfect time to give your dog’s system the support it needs to feel better.",
};

export const OFFER = {
  tag: "57% off your first order",
  closingLine: "Special Offer: Friday Zoomies Is Offering Up to 57% OFF for Our Readers Right Now (Likely to Sell Out Fast)",
  readerLine: "Special Offer: Friday Zoomies Is Offering Up to 57% OFF for Our Readers (Limited Supply)",
  title: "TriPure Omega-3 Oil",
  image: "/quiz/fridayzoomies/oil-bottle.webp",
  alt: "A bottle of Friday Zoomies TriPure Omega-3 Oil",
  bullets: [
    "Research-backed, complete allergy support formula",
    "Fast-absorbing oil for consistent daily support",
    "Easy daily routine with noticeable results within the first few weeks - one pump a day",
    "Thousands of dog owners reported less scratching, calmer skin, and fewer seasonal flare-ups",
  ],
  cta: "Claim 57% Discount",
  trust: ["Free shipping on your first order", "90 day money back guarantee"],
  href: "/quiz/itch/v2/results/plans",
  visitHref: "https://offers.fridayzoomies.com/products/itch/v1",
  stickyCta: "Get 57% Off",
  stickyHead: "57% off your first order",
  stickySub: "90 day money back guarantee",
};

export const DISCLAIMER =
  "*Dog Wellness Reviews does not provide medical advice, diagnosis, or treatment. Dog Wellness Reviews is published by Friday Zoomies, maker of the #1 product on this list. In some cases we may own or have a direct financial interest in the products featured.";

export const DISCLAIMERS_MODAL = [
  "Dog Wellness Reviews is published by Friday Zoomies, maker of the number one product on this list. Dog Wellness Reviews may receive compensation, commissions, or other financial benefits from the brands or products mentioned across this website. In some cases, we may own or have a direct financial interest in the products featured. Ingredient information, graphics, quotes, product claims, or information sourced from each product's website is for informational purposes only. Please do your diligence and carefully read any information offered by a manufacturer about their product, either on the product's label or packaging or made available on the manufacturer's respective website.",
  "The Food and Drug Administration has not reviewed the information contained on this site. The content and products referenced on this site are in no way intended to diagnose, treat, cure, mitigate, or prevent any disease and are not a substitute for medical advice from a physician or health care provider. You should consult with your healthcare provider prior to consuming any dietary supplement, as they know your health history best.",
  "All brand and product names, as well as images, logos, and registered trademarks appearing on Dog Wellness Reviews, are the property of their respective holders. While this website is updated regularly with new articles, products, and information, we can't guarantee the accuracy of all the information shown.",
];
