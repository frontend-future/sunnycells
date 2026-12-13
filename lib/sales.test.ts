import test from "node:test";
import assert from "node:assert/strict";
import { currentSale, SALES } from "./sales.ts";

const at = (iso: string) => currentSale(new Date(`${iso}T17:00:00Z`));

test("the sale follows the calendar, boundaries included", () => {
  assert.equal(at("2026-12-13"), "Christmas Sale");
  assert.equal(at("2026-12-03"), "Christmas Sale");
  assert.equal(at("2026-12-02"), "Black Friday Sale");
  assert.equal(at("2027-01-01"), "New Year Sale");
  assert.equal(at("2027-02-14"), "Valentine’s Day Sale");
  assert.equal(at("2027-02-15"), "National Puppy Day Sale");
  assert.equal(at("2027-04-30"), "National Puppy Day Sale");
  assert.equal(at("2027-05-09"), "Mother’s Day Sale");
  assert.equal(at("2027-07-05"), "Fourth of July Sale");
  assert.equal(at("2027-09-06"), "National Dog Day Sale");
  assert.equal(at("2027-10-31"), "Fall Sale");
});

test("every day of a leap year has a sale", () => {
  for (let t = Date.UTC(2028, 0, 1, 17); t < Date.UTC(2029, 0, 1); t += 86_400_000) {
    assert.ok(SALES.some((s) => s.name === currentSale(new Date(t))));
  }
});
