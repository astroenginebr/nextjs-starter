import { createHmac, timingSafeEqual } from "node:crypto";

export const WEBHOOK_TOLERANCE_SECONDS = 300;

export function verifyWebhook(input: {
  rawBody: string;
  timestamp: string | null;
  signature: string | null;
  secret: string;
  now?: number;
}): boolean {
  if (!input.timestamp || !/^\d+$/.test(input.timestamp)) return false;
  if (!input.signature || !/^[a-f0-9]{64}$/.test(input.signature)) return false;
  const timestamp = Number(input.timestamp);
  const now = input.now ?? Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(timestamp) || Math.abs(now - timestamp) > WEBHOOK_TOLERANCE_SECONDS) {
    return false;
  }
  const expected = createHmac("sha256", input.secret)
    .update(`${input.timestamp}.${input.rawBody}`)
    .digest("hex");
  return timingSafeEqual(Buffer.from(input.signature, "hex"), Buffer.from(expected, "hex"));
}

export interface AstroWebhookPayload {
  livemode?: boolean;
  externalReference?: string;
  payment?: { id?: string; status?: string };
  subscription?: { id?: string; status?: string };
}

export type AccessState = "active" | "restricted" | "revoked" | "unchanged";

export function accessStateFor(eventType: string, payload: AstroWebhookPayload): AccessState {
  if (payload.livemode !== true) return "unchanged";
  if (["payment.approved", "subscription.activated", "subscription.renewed"].includes(eventType)) {
    return "active";
  }
  if (["subscription.past_due", "invoice.payment_failed"].includes(eventType)) return "restricted";
  if (["subscription.canceled", "payment.disputed"].includes(eventType)) return "revoked";
  return "unchanged";
}

