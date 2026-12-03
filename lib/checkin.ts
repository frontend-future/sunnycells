/**
 * "Not really. Not seeing it." in the Quick check-in email links to /good-to-know?e={email}, where Loops fills
 * the contact's address into the link. The page posts it here and Jake gets a Resend email to check in with them.
 *
 * Loops' email.clicked webhook does not say which link was clicked, so the address rides on the link itself.
 */
import { Resend } from "resend";
import { escapeHtml, FROM_NAME, type Result } from "@/lib/notify";

export { cleanEmail } from "./clean-email";

export const CHECKIN_TO = process.env.CHECKIN_NOTIFY_TO ?? "jake@fridayzoomies.com";

type Contact = { firstName?: string; dogName?: string };

/** The Loops contact for this address: null when there is none, undefined when Loops could not be asked. */
async function findContact(email: string): Promise<Contact | null | undefined> {
  if (!process.env.LOOPS_API_KEY) return undefined;
  try {
    const res = await fetch(`https://app.loops.so/api/v1/contacts/find?email=${encodeURIComponent(email)}`, {
      headers: { Authorization: `Bearer ${process.env.LOOPS_API_KEY}` },
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return undefined;
    return ((await res.json()) as Contact[])[0] ?? null;
  } catch {
    return undefined;
  }
}

export async function notifyNotSeeingResults(email: string): Promise<Result> {
  const apiKey = process.env.RESEND_API_KEY;
  const domain = process.env.RESEND_EMAIL_DOMAIN;
  if (!apiKey || !domain) return { ok: false, error: "RESEND_API_KEY or RESEND_EMAIL_DOMAIN not configured" };

  /* Anyone can open the link with any address, so only a real contact gets through. If Loops is down, send anyway. */
  const contact = await findContact(email);
  if (contact === null) return { ok: false, error: "not a contact" };

  const who = [contact?.firstName, contact?.dogName && `dog: ${contact.dogName}`].filter(Boolean).join(", ");
  const day = new Date().toISOString().slice(0, 10);
  const { error } = await new Resend(apiKey).emails.send(
    {
      from: `${FROM_NAME} <notifications@${domain}>`,
      to: CHECKIN_TO,
      subject: `Check in with ${email}: not seeing results`,
      html: `<div style="font-family: sans-serif; font-size: 14px; line-height: 1.6;">
        <p><strong>${escapeHtml(email)}</strong>${who ? ` (${escapeHtml(who)})` : ""} answered "Not really. Not seeing it." on the Quick check-in email.</p>
        <p>Reach out to them: ask how much they give and how often, and offer help.</p>
      </div>`,
    },
    { idempotencyKey: `checkin-${email}-${day}` }, // the same person clicking twice in a day sends one alert
  );
  return error ? { ok: false, error: error.message } : { ok: true };
}
