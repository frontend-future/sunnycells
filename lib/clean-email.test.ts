import test from "node:test";
import assert from "node:assert/strict";
import { cleanEmail } from "./clean-email.ts";

test("a plus that a query string turned into a space comes back as a plus", () => {
  assert.equal(cleanEmail("jo hn@example.com"), "jo+hn@example.com");
});

test("addresses are trimmed and lowercased", () => {
  assert.equal(cleanEmail("  Pat@Example.COM "), "pat@example.com");
});

test("anything that is not an address is refused", () => {
  assert.equal(cleanEmail(undefined), null);
  assert.equal(cleanEmail("not an email"), null);
  assert.equal(cleanEmail("a@b"), null);
  assert.equal(cleanEmail(`${"a".repeat(250)}@x.com`), null);
});
