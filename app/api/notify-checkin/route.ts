import { NextResponse } from "next/server";
import { cleanEmail, notifyReply } from "@/lib/checkin";

/* Called by the /good-to-know page when it opens from the Quick check-in email's "Not really" button. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: unknown; reply?: unknown } | null;
  const email = cleanEmail(body?.email);
  if (!email) return NextResponse.json({ ok: false, error: "bad email" }, { status: 400 });
  const result = await notifyReply(email, body?.reply);
  /* The response is 200 either way, so the log is where a skipped or failed alert shows up. */
  console.log("notify-checkin", email, body?.reply, result.ok ? "sent" : `not sent: ${result.error}`);
  return NextResponse.json(result);
}
