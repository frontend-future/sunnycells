import test from "node:test";
import assert from "node:assert/strict";
import { OIL_FIRST, OIL_PRICE, OIL_SAVE, OIL_SAVE_PCT } from "./fzPlans.ts";

test("the v2 oil order is $25 today and $58 after: the $33 coupon is the difference", () => {
  assert.equal(OIL_PRICE - OIL_SAVE, OIL_FIRST);
  assert.equal(OIL_FIRST, 25);
  assert.equal(OIL_SAVE, 33);
  assert.equal(OIL_SAVE_PCT, 57);
});
