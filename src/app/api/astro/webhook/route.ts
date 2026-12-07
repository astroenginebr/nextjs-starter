import { NextResponse } from "next/server";
import { serverConfig } from "@/lib/config";
import { applyDemoEvent } from "@/lib/demo-store";
import { accessStateFor, type AstroWebhookPayload, verifyWebhook } from "@/lib/webhook";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const config = serverConfig();
  const valid = verifyWebhook({
    rawBody,
    timestamp: request.headers.get("astro-timestamp"),
    signature: request.headers.get("astro-signature"),
    secret: config.webhookSecret,
  });
  if (!valid) return NextResponse.json({ error: "Invalid signature." }, { status: 401 });

  const eventId = request.headers.get("astro-event-id");
  const eventType = request.headers.get("astro-event-type");
  if (!eventId || !eventType) {
    return NextResponse.json({ error: "Missing event headers." }, { status: 400 });
  }

  let payload: AstroWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as AstroWebhookPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }
  const userId = payload.externalReference;
  if (!userId) return NextResponse.json({ received: true, ignored: "No external reference." });

  const result = applyDemoEvent(eventId, userId, accessStateFor(eventType, payload));
  return NextResponse.json({ received: true, duplicate: result.duplicate });
}

