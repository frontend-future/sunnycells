import { NextResponse } from "next/server";
import { Resend } from "resend";
import { escapeHtml, FROM_NAME, NOTIFY_TO_EMAIL, postToSlack, type Result } from "@/lib/notify";
import { attributionLines } from "@/lib/attribution";
import { landerLabel, landerTag } from "@/lib/notify-lander";
import { stageFor, type Stage } from "@/lib/notify-stage";

type Shipping = {
  email: string;
  firstName: string;
  lastName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  phone?: string;
};

type NotifyPayload = {
  shipping: Shipping;
  plan: string;
  total: number;
  stage?: Stage;
  /** Which entry point wrote into the shared cart: the quiz funnel or one of the
      listicles selling the same product. Absent for an older client. */
  lander?: string;
  /** The product this checkout is for. This route is shared across every product's
      checkout, and "plan" alone (e.g. "3 month supply") does not say which one.
      Absent for an older client. */
  product?: string;
};

async function sendEmail(p: NotifyPayload, name: string, attribution: string[]): Promise<Result> {
  const stage = stageFor(p.stage);
  const apiKey = process.env.RESEND_API_KEY;
  const domain = process.env.RESEND_EMAIL_DOMAIN;
  if (!apiKey || !domain) {
    return { ok: false, error: "RESEND_API_KEY or RESEND_EMAIL_DOMAIN not configured" };
  }

  const { shipping, plan, total } = p;
  const address = [shipping.line1, shipping.line2, `${shipping.city}, ${shipping.state} ${shipping.zip}`]
    .filter(Boolean)
    .map((l) => escapeHtml(l as string))
    .join("<br>");

  const html = `
    <div style="font-family: sans-serif; font-size: 14px; color: #0D0D0C; line-height: 1.6;">
      <h2 style="margin: 0 0 12px;">${stage.title}</h2>
      <p>${p.product ? `<strong>Product:</strong> ${escapeHtml(p.product)}<br>` : ""}
      ${landerLabel(p.lander) ? `<strong>Funnel:</strong> ${escapeHtml(landerLabel(p.lander)!)}<br>` : ""}
      <strong>Plan:</strong> ${escapeHtml(plan)}<br>
      <strong>Total:</strong> $${total}</p>
      <p><strong>Name:</strong> ${escapeHtml(name)}<br>
      <strong>Email:</strong> ${escapeHtml(shipping.email)}<br>
      <strong>Phone:</strong> ${escapeHtml(shipping.phone || "—")}</p>
      <p><strong>Shipping address:</strong><br>${address}</p>
      ${attribution.length ? `<p><strong>Attribution:</strong><br>${attribution.map(escapeHtml).join("<br>")}</p>` : ""}
      <p style="color: #6B6B60; font-size: 12px; margin-top: 24px;">
        ${stage.note}
      </p>
    </div>
  `;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: `${FROM_NAME} <notifications@${domain}>`,
    to: NOTIFY_TO_EMAIL,
    subject: `${stage.subject}${landerTag(p.lander)}: ${name || shipping.email}, $${total}`,
    html,
  });

  return error ? { ok: false, error: error.message } : { ok: true };
}

async function sendSlack(p: NotifyPayload, name: string): Promise<Result> {
  const stage = stageFor(p.stage);
  const { shipping, plan, total } = p;
  const address = [shipping.line1, shipping.line2, `${shipping.city}, ${shipping.state} ${shipping.zip}`]
    .filter(Boolean)
    .join(", ");

  return postToSlack(`${stage.title}: ${name || shipping.email}, $${total}`, [
    {
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*${stage.title}*\n${p.product ? `*Product:* ${p.product}\n` : ""}${landerLabel(p.lander) ? `*Funnel:* ${landerLabel(p.lander)}\n` : ""}*Plan:* ${plan}\n*Total:* $${total}\n*Name:* ${name}\n*Email:* ${shipping.email}\n*Phone:* ${shipping.phone || "—"}\n*Shipping:* ${address}`,
      },
    },
    {
      type: "context",
      elements: [
        { type: "mrkdwn", text: stage.note },
      ],
    },
  ]);
}

export async function POST(request: Request) {
  let payload: NotifyPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { shipping, plan, total } = payload;
  if (!shipping?.email || !plan || typeof total !== "number") {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const name = `${shipping.firstName ?? ""} ${shipping.lastName ?? ""}`.trim();
  const [email, slack] = await Promise.all([
    sendEmail(payload, name, attributionLines(request.headers.get("cookie"))),
    sendSlack(payload, name),
  ]);
  return NextResponse.json({ email, slack });
}
