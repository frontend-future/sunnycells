/**
 * Ad attribution without a paid tool. The browser keeps two first-party cookies, and the
 * notify routes read them off the request, so no checkout or quiz call site has to change.
 *
 * fz_ft: first touch, written once (the page that started the journey, even with no UTMs).
 * fz_lt: last touch, rewritten whenever a click arrives carrying UTMs, an ad id or fbclid.
 *
 * Lives outside the route and the component so it can be tested without next/server or the
 * DOM, same reason as notify-lander.ts.
 */
export const FIRST_TOUCH = "fz_ft";
export const LAST_TOUCH = "fz_lt";
export const MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

/* Every utm_* is kept, plus the ids Meta's dynamic URL parameters can fill in. */
const EXTRA_KEYS = ["fbclid", "aid", "sid", "cid", "ad_id", "adset_id", "campaign_id"];
const VALUE_MAX = 100;

export type Touch = { p: Record<string, string>; page: string; ref?: string; t: string };

/** The params worth keeping from a query string. Empty when the visit carried none. */
export function adParams(search: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of new URLSearchParams(search)) {
    const key = k.toLowerCase();
    if ((key.startsWith("utm_") || EXTRA_KEYS.includes(key)) && v) out[key] = v.slice(0, VALUE_MAX);
  }
  return out;
}

/** A referrer on the same site is navigation, not a source. */
export function externalRef(referrer: string, host: string): string | undefined {
  try {
    const h = new URL(referrer).hostname;
    return h && h !== host ? h : undefined;
  } catch {
    return undefined;
  }
}

export function makeTouch(search: string, page: string, referrer: string, host: string, now = new Date()): Touch {
  return { p: adParams(search), page, ref: externalRef(referrer, host), t: now.toISOString().slice(0, 10) };
}

/** Pulls one touch out of a Cookie header. Anything malformed reads as absent. */
export function readTouch(cookieHeader: string | null | undefined, name: string): Touch | null {
  for (const part of (cookieHeader ?? "").split(";")) {
    const i = part.indexOf("=");
    if (i < 0 || part.slice(0, i).trim() !== name) continue;
    try {
      const t = JSON.parse(decodeURIComponent(part.slice(i + 1).trim())) as Touch;
      return t && typeof t.page === "string" && t.p && typeof t.p === "object" ? t : null;
    } catch {
      return null;
    }
  }
  return null;
}

function describe(t: Touch): string {
  const p = t.p;
  const bits = [
    `landed on ${t.page}`,
    p.utm_source && `source ${p.utm_source}`,
    p.utm_campaign && `campaign ${p.utm_campaign}`,
    p.utm_term && `ad set ${p.utm_term}`,
    p.utm_content && `ad ${p.utm_content}`,
    p.aid && `ad id ${p.aid}`,
    t.ref && `from ${t.ref}`,
    p.fbclid && "fbclid present",
  ].filter(Boolean);
  return `${bits.join(", ")} (${t.t})`;
}

/** Plain-text lines for an email or alert. Empty when nothing was captured, so the email is unchanged. */
export function attributionLines(cookieHeader: string | null | undefined): string[] {
  const first = readTouch(cookieHeader, FIRST_TOUCH);
  const last = readTouch(cookieHeader, LAST_TOUCH);
  const lines: string[] = [];
  if (first) lines.push(`First touch: ${describe(first)}`);
  if (last && (!first || JSON.stringify(last.p) !== JSON.stringify(first.p))) lines.push(`Last touch: ${describe(last)}`);
  return lines;
}

/**
 * The same touches as flat Stripe metadata (ft_* for first touch, lt_* for last), ready to
 * spread onto a customer, subscription or payment. Short keys and values capped at 100 chars,
 * so it stays well inside Stripe's 50 keys and 500 characters. Empty when nothing was captured.
 */
export function attributionMetadata(cookieHeader: string | null | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  const add = (prefix: string, t: Touch | null) => {
    if (!t) return;
    const set = (k: string, v?: string) => v && (out[`${prefix}_${k}`] = String(v).slice(0, VALUE_MAX));
    set("page", t.page);
    set("source", t.p.utm_source);
    set("campaign", t.p.utm_campaign);
    set("adset", t.p.utm_term);
    set("ad", t.p.utm_content);
    set("aid", t.p.aid);
    set("ref", t.ref);
    set("date", t.t);
  };
  add("ft", readTouch(cookieHeader, FIRST_TOUCH));
  add("lt", readTouch(cookieHeader, LAST_TOUCH));
  return out;
}
