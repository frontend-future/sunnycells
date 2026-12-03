import { NextResponse } from "next/server";
import { syncDelivered } from "@/lib/delivered";

/* Run daily by the Vercel cron in vercel.json, which sends CRON_SECRET as a bearer token. ?dry=1 lists who would be sent. */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const result = await syncDelivered(new URL(request.url).searchParams.has("dry"));
    console.log("delivered-sync", JSON.stringify(result));
    return NextResponse.json(result);
  } catch (e) {
    console.error("delivered-sync failed", e);
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
