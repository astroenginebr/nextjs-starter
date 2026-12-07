"use client";

import { useState } from "react";

export function CheckoutButton({ label = "Start with Orbit" }: { label?: string }) {
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  async function startCheckout() {
    setState("loading");
    try {
      const response = await fetch("/api/astro/checkout", { method: "POST" });
      const body = (await response.json()) as { url?: string };
      if (!response.ok || !body.url) throw new Error("Checkout is unavailable.");
      window.location.assign(body.url);
    } catch {
      setState("error");
    }
  }
  return (
    <div className="checkout-action">
      <button className="primary-button" type="button" onClick={startCheckout} disabled={state === "loading"}>
        {state === "loading" ? "Opening secure checkout…" : label}
      </button>
      {state === "error" && <p className="form-error" role="alert">Checkout could not be started. Check the server configuration.</p>}
    </div>
  );
}

