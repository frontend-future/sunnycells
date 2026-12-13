import test from "node:test";
import assert from "node:assert/strict";
import { currentSale } from "./sales.ts";

const at = (iso: string) => currentSale(new Date(`${iso}T17:00:00Z`));

test("the sale is the calendar month's, switching on the 1st", () => {
  assert.equal(at("2026-12-13"), "Christmas Sale");
  assert.equal(at("2026-11-30"), "Black Friday Sale");
  assert.equal(at("2026-12-01"), "Christmas Sale");
  assert.equal(at("2027-01-01"), "New Year Sale");
  assert.equal(at("2027-03-23"), "National Puppy Day Sale");
  assert.equal(at("2027-04-30"), "National Pet Day Sale");
  assert.equal(at("2027-09-06"), "Labor Day Sale");
  assert.equal(at("2027-10-31"), "Halloween Sale");
});

test("midnight Eastern is the switch, not midnight UTC", () => {
  assert.equal(currentSale(new Date("2027-02-01T04:59:00Z")), "New Year Sale");
  assert.equal(currentSale(new Date("2027-02-01T05:01:00Z")), "Valentine’s Day Sale");
});
