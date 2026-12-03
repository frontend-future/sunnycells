import { NextResponse } from "next/server";
import { cleanEmail, notifyNotSeeingResults } from "@/lib/checkin";

/* Called by the /good-to-know page when it opens from the Quick check-in email's "Not really" button. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: unknown } | null;
  const email = cleanEmail(body?.email);
  if (!email) return NextResponse.json({ ok: false, error: "bad email" }, { status: 400 });
  return NextResponse.json(await notifyNotSeeingResults(email));
}
