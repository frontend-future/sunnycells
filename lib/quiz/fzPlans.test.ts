import test from "node:test";
import assert from "node:assert/strict";
import { OIL_FIRST, OIL_PLANS, OIL_PRICE, OIL_SAVE, OIL_SAVE_PCT } from "./fzPlans.ts";

test("the v4 plans are $30, $55 and $80 today, then $50 every 4 weeks, $99 every 8 and $149 every 12", () => {
  const got = (["m1", "m2", "m3"] as const).map((k) => { const p = OIL_PLANS[k]; return [p.entry, p.recur, p.weeks, p.days, p.bottles]; });
  assert.deepEqual(got, [[30, 50, 4, 28, 1], [55, 99, 8, 56, 2], [80, 149, 12, 84, 3]]);
});

test("the v2 oil order is $25 today and $58 after: the $33 coupon is the difference", () => {
  assert.equal(OIL_PRICE - OIL_SAVE, OIL_FIRST);
  assert.equal(OIL_FIRST, 25);
  assert.equal(OIL_SAVE, 33);
  assert.equal(OIL_SAVE_PCT, 57);
});
