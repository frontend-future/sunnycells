/* Sends one event to Klaviyo. Never throws: a Klaviyo problem must not fail the Stripe webhook. */
const REVISION = "2025-07-15";

/** Resolves true when Klaviyo accepted the event. `uniqueId` makes a retry a no-op. */
export async function klaviyoEvent(p: { email: string; metric: string; properties?: object; uniqueId?: string }): Promise<boolean> {
  const key = process.env.KLAVIYO_PRIVATE_KEY;
  if (!key) return false;
  const email = p.email.trim().toLowerCase();
  try {
    const res = await fetch("https://a.klaviyo.com/api/events/", {
      method: "POST",
      headers: { Authorization: `Klaviyo-API-Key ${key}`, revision: REVISION, "Content-Type": "application/vnd.api+json", Accept: "application/vnd.api+json" },
      body: JSON.stringify({
        data: {
          type: "event",
          attributes: {
            properties: p.properties ?? {},
            ...(p.uniqueId ? { unique_id: p.uniqueId } : {}),
            metric: { data: { type: "metric", attributes: { name: p.metric } } },
            profile: { data: { type: "profile", attributes: { email } } },
          },
        },
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) throw new Error(`Klaviyo returned ${res.status}`);
    return true;
  } catch (e) {
    console.error("klaviyo event", p.metric, email, e);
    return false;
  }
}

/** Stripe's `invoice.upcoming` fires a set number of days before a renewal charge (Stripe Dashboard,
    Billing settings). The Klaviyo billing reminder flow triggers on this event. The Stripe event id
    is the unique id, so a retry does not email twice. */
export function notifyUpcomingShipment(p: { email: string; eventId: string; chargeDate: Date; product?: string }): Promise<boolean> {
  const chargeDate = p.chargeDate.toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "America/Chicago" });
  return klaviyoEvent({ email: p.email, metric: "Upcoming Shipment", properties: { chargeDate, product: p.product ?? "" }, uniqueId: p.eventId });
}
