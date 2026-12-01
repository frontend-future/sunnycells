import test from "node:test";
import assert from "node:assert/strict";
import { adParams, attributionLines, externalRef, makeTouch, readTouch, FIRST_TOUCH, LAST_TOUCH } from "./attribution.ts";

const cookie = (name: string, t: unknown) => `${name}=${encodeURIComponent(JSON.stringify(t))}`;

test("keeps utm_* and ad ids, drops everything else, and caps long values", () => {
  const p = adParams("?utm_source=meta&UTM_Campaign=c1&aid=123&fbclid=abc&foo=bar&utm_term=" + "x".repeat(300));
  assert.equal(p.utm_source, "meta");
  assert.equal(p.utm_campaign, "c1");
  assert.equal(p.aid, "123");
  assert.equal(p.fbclid, "abc");
  assert.equal(p.foo, undefined);
  assert.equal(p.utm_term.length, 100);
  assert.deepEqual(adParams(""), {});
});

test("a same-site referrer is not a source", () => {
  assert.equal(externalRef("https://offers.fridayzoomies.com/dih-quiz", "offers.fridayzoomies.com"), undefined);
  assert.equal(externalRef("https://l.facebook.com/", "offers.fridayzoomies.com"), "l.facebook.com");
  assert.equal(externalRef("", "offers.fridayzoomies.com"), undefined);
});

test("first touch reads back from a Cookie header and names the lander and the ad", () => {
  const ft = makeTouch("?utm_source=meta&utm_campaign=c1&utm_content=ad7&aid=9", "/dih-quiz", "", "x.com", new Date("2026-12-01"));
  const lines = attributionLines(`a=1; ${cookie(FIRST_TOUCH, ft)}; b=2`);
  assert.equal(lines.length, 1);
  assert.match(lines[0], /^First touch: landed on \/dih-quiz, source meta, campaign c1, ad ad7, ad id 9 \(2026-12-01\)$/);
});

test("last touch only appears when it differs from the first", () => {
  const a = makeTouch("?utm_content=ad1", "/dih-quiz", "", "x.com");
  const b = makeTouch("?utm_content=ad2", "/plc-quiz", "", "x.com");
  assert.equal(attributionLines(`${cookie(FIRST_TOUCH, a)}; ${cookie(LAST_TOUCH, a)}`).length, 1);
  const both = attributionLines(`${cookie(FIRST_TOUCH, a)}; ${cookie(LAST_TOUCH, b)}`);
  assert.equal(both.length, 2);
  assert.match(both[1], /^Last touch: .*ad ad2/);
});

test("no cookie or a malformed one adds nothing and never throws", () => {
  assert.deepEqual(attributionLines(null), []);
  assert.deepEqual(attributionLines(""), []);
  assert.equal(readTouch(`${FIRST_TOUCH}=%7Bnot-json`, FIRST_TOUCH), null);
  assert.equal(readTouch(`${FIRST_TOUCH}=${encodeURIComponent('"string"')}`, FIRST_TOUCH), null);
});
