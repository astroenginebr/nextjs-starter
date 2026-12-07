export interface CheckoutSession {
  id: string;
  uiMode: "hosted" | "embedded" | "custom";
  url?: string;
  clientSecret?: string;
  expiresAt: string;
}

export class AstroRequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly requestId?: string,
  ) {
    super(message);
    this.name = "AstroRequestError";
  }
}

export async function createHostedCheckout(input: {
  apiUrl: string;
  apiKey: string;
  checkout: string;
  priceId: string;
  externalReference: string;
  customerEmail?: string;
}): Promise<CheckoutSession> {
  const response = await fetch(new URL("/developer/v1/checkout-sessions", input.apiUrl), {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "x-api-key": input.apiKey,
    },
    body: JSON.stringify({
      checkout: input.checkout,
      items: [{ priceId: input.priceId, quantity: 1 }],
      uiMode: "hosted",
      externalReference: input.externalReference,
      ...(input.customerEmail ? { customer: { email: input.customerEmail } } : {}),
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const payload = (await response.json().catch(() => ({}))) as {
    data?: CheckoutSession;
    detail?: string;
    requestId?: string;
  };
  if (!response.ok || !payload.data) {
    throw new AstroRequestError(
      payload.detail ?? `Astro returned HTTP ${response.status}.`,
      response.status,
      payload.requestId,
    );
  }
  if (!payload.data.url) throw new AstroRequestError("Astro did not return a hosted checkout URL.", 502);
  return payload.data;
}

