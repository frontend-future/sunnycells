/* The three ways to buy Pure Omega Salmon Oil on the v3 plans page. One source for the page, the
   checkout, the subscribe route and the webhook, so a price is never typed in two places.
   Stripe holds the real prices under these lookup keys (scripts/fz-oil-plans.mjs creates them);
   the server checks the amounts it finds against these numbers before charging anyone. */
export type OilPlan = "1" | "3" | "once" | "p1" | "p3";

/** Every rebill, 28 days apart. */
export const OIL_RECUR = 49.99;
export const OIL_RECUR_KEY = "fz_oil_recur_4w";
/* The v2 oil order is $25 today, then $58 every 4 weeks. The first order is a fixed $25 (a $33 coupon, OIL_FIRST_COUPON),
   not half of the rebill: 50% of $58 would be $29. The server checks the Stripe price (fz_oil_recur_4w_58) against OIL_PRICE. */
export const OIL_PRICE = 58;
export const OIL_FIRST = 25;
export const OIL_SAVE = OIL_PRICE - OIL_FIRST;
/** The saving as a whole percent of the $58 price: 33 / 58 is 56.9, shown as 57. */
export const OIL_SAVE_PCT = Math.round((OIL_SAVE / OIL_PRICE) * 100);
export const OIL_PRICE_KEY = "fz_oil_recur_4w_58";
export const OIL_FIRST_COUPON = "fz_oil_first_33";

/** What a one time buyer pays to ship. Subscribers ship free. */
export const OIL_SHIPPING = 5;
export const OIL_SHIPPING_KEY = "fz_oil_once_ship";

/* Per plan: `recur` is what every rebill costs and `recurKey` its Stripe price, `days` how long until the first one
   (the trial), and `weeks` the rebill cadence. */
type Plan = { label: string; bottles: number; entry: number; key: string; days: number; recur: number; recurKey: string; weeks: number };
const V3 = { recur: OIL_RECUR, recurKey: OIL_RECUR_KEY, weeks: 4 };
export const OIL_PLANS: Record<OilPlan, Plan> = {
  "1": { label: "1 Month Trial", bottles: 1, entry: 29.99, key: "fz_oil_1m_entry", days: 28, ...V3 },
  "3": { label: "3 Month Supply", bottles: 3, entry: 74.99, key: "fz_oil_3m_entry", days: 84, ...V3 },
  once: { label: "One Time Purchase", bottles: 1, entry: 59.99, key: "fz_oil_once", days: 0, ...V3 },
  /* /products/itch/v1 and /checkout/itch/v1. One bottle SKU in Shopify: the plan only sets the Stripe prices and how many
     bottles ship. Rebills are the $49 product price plus shipping ($58 / $159), so no free shipping after the first order. */
  p1: { label: "1 Bottle", bottles: 1, entry: 34, key: "fz_oil_entry_1", days: 28, recur: 58, recurKey: "fz_oil_recur_1", weeks: 4 },
  p3: { label: "3 Bottles", bottles: 3, entry: 68, key: "fz_oil_entry_3", days: 84, recur: 159, recurKey: "fz_oil_recur_3", weeks: 12 },
};

export const isOilPlan = (v: unknown): v is OilPlan => typeof v === "string" && v in OIL_PLANS;

/* The only discount code the plans accept: it takes any plan's first charge down to $1, so a real order can be
   run end to end through Stripe and Shopify. The server makes a one use coupon for it each time. */
export const OIL_TEST_CODE = "TESTV3";
export const isTestCode = (c: unknown) => typeof c === "string" && c.trim().toUpperCase() === OIL_TEST_CODE;
/** Cents off that leave $1.00 to pay on the plan's first charge. */
export const testOff = (plan: OilPlan) => Math.round((OIL_PLANS[plan].entry + (plan === "once" ? OIL_SHIPPING : 0)) * 100) - 100;
