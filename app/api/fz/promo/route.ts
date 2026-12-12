import { NextResponse } from "next/server";
import { quotePromo } from "@/lib/stripe/promo";
import { OIL_PRICE, OIL_TEST_CODE, isOilPlan, isTestCode, testOff } from "@/lib/quiz/fzPlans";

/* The checkout's discount code box. Prices the first invoice with a typed code. */
export async function POST(req: Request) {
  const { code, plan, product } = (await req.json().catch(() => ({}))) as { code?: string; plan?: string; product?: string };
  /* The v3 plans take the test code and nothing else. */
  if (isOilPlan(plan)) {
    return isTestCode(code)
      ? NextResponse.json({ code: OIL_TEST_CODE, total: 100, discount: testOff(plan) })
      : NextResponse.json({ error: "That code is not valid." }, { status: 404 });
  }
  /* The v2 oil order takes the test code too: first invoice $1. */
  if (product === "oil" && isTestCode(code)) return NextResponse.json({ code: OIL_TEST_CODE, total: 100, discount: OIL_PRICE * 100 - 100 });
  try {
    const q = typeof code === "string" ? await quotePromo(code, product === "oil" ? OIL_PRICE * 100 : 5000) : null;
    if (!q) return NextResponse.json({ error: "That code is not valid." }, { status: 404 });
    return NextResponse.json({ code: q.code, total: q.total, discount: q.discount });
  } catch (e) {
    console.error("fz promo", e);
    return NextResponse.json({ error: "Could not check that code. Try again." }, { status: 502 });
  }
}
