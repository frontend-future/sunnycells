/**
 * Starts the Loops "Post-delivery onboarding" workflow. Shopify marks a fulfillment DELIVERED from the USPS
 * tracking on the label, so once a day we look for first orders delivered recently and send Loops a
 * `productDelivered` event. The workflow's trigger is set to once per contact, so nobody enters twice, and
 * renewals never qualify because only orders tagged first-order are looked at.
 */
import { shopify } from "./shopify/admin";
import { loops } from "./loops";

/** Deliveries before this are not enrolled, so switching the workflow on does not email last month's customers. */
const START = "2026-12-03T00:00:00Z";
/** Wider than the daily run, so a missed day is picked up the next. Loops' trigger frequency stops repeats. */
const WINDOW_HOURS = 72;

type Order = {
  id: string;
  name: string;
  email: string | null;
  test: boolean;
  fulfillments: { deliveredAt: string | null }[];
};

export async function syncDelivered(dry: boolean) {
  const since = new Date(Date.now() - 14 * 86_400_000).toISOString().slice(0, 10);
  const d = await shopify<{ orders: { nodes: Order[] } }>(
    `query($q:String!){orders(first:100,sortKey:CREATED_AT,reverse:true,query:$q){nodes{id name email test fulfillments(first:5){deliveredAt}}}}`,
    { q: `tag:first-order fulfillment_status:fulfilled created_at:>=${since}` },
  );
  const cutoff = Math.max(Date.parse(START), Date.now() - WINDOW_HOURS * 3_600_000);
  const due = d.orders.nodes.filter(
    (o) => !o.test && o.email && o.fulfillments.some((f) => f.deliveredAt && Date.parse(f.deliveredAt) >= cutoff),
  );
  if (!dry) {
    for (const o of due) {
      await loops(
        "/events/send",
        { email: o.email!.trim().toLowerCase(), eventName: "productDelivered", eventProperties: { orderNumber: o.name } },
        { "Idempotency-Key": `delivered-${o.id}` },
      );
    }
  }
  return { checked: d.orders.nodes.length, enrolled: due.map((o) => o.name), dry };
}
