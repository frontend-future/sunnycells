/** A "+" in a query string decodes to a space, and Loops does not promise to encode it, so a space is a plus.
    Pure, so it can be tested without the Resend and route imports. */
export function cleanEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim().replace(/ /g, "+").toLowerCase();
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}
