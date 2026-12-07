import { NextResponse } from "next/server";
import { createHostedCheckout } from "@/lib/astro";
import { serverConfig } from "@/lib/config";

export async function POST(request: Request) {
  try {
    const config = serverConfig();
    const body = (await request.json().catch(() => ({}))) as { email?: unknown };
    const customerEmail = typeof body.email === "string" ? body.email.trim() : undefined;
    const session = await createHostedCheckout({
      apiUrl: config.apiUrl,
      apiKey: config.apiKey,
      checkout: config.checkoutSlug,
      priceId: config.priceId,
      externalReference: config.demoUserId,
      ...(customerEmail ? { customerEmail } : {}),
    });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    const requestId = error instanceof Error && "requestId" in error ? String(error.requestId ?? "") : "";
    console.error("Checkout session creation failed", { requestId });
    return NextResponse.json({ error: "Unable to start checkout.", requestId }, { status: 502 });
  }
}

