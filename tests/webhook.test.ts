import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { describe, it } from "node:test";
import { accessStateFor, verifyWebhook } from "../src/lib/webhook";

describe("Astro webhook verification", () => {
  const secret = "test-signing-secret-at-least-32-characters";
  const rawBody = JSON.stringify({ livemode: true, externalReference: "user_1" });
  const timestamp = "1796600000";
  const signature = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex");

  it("accepts an exact, current raw body", () => {
    assert.equal(verifyWebhook({ rawBody, timestamp, signature, secret, now: 1796600000 }), true);
  });
  it("rejects a modified body and stale timestamps", () => {
    assert.equal(verifyWebhook({ rawBody: `${rawBody} `, timestamp, signature, secret, now: 1796600000 }), false);
    assert.equal(verifyWebhook({ rawBody, timestamp, signature, secret, now: 1796600600 }), false);
  });
  it("does not grant access for sandbox events", () => {
    assert.equal(accessStateFor("payment.approved", { livemode: false }), "unchanged");
    assert.equal(accessStateFor("payment.approved", { livemode: true }), "active");
    assert.equal(accessStateFor("payment.disputed", { livemode: true }), "revoked");
  });
});

