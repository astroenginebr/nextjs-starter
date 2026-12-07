import { CheckoutButton } from "@/components/checkout-button";

export default function Plans() {
  return (
    <main className="plans-page">
      <p className="eyebrow">SIMPLE, PREDICTABLE PRICING</p>
      <h1>Start focused. Scale calmly.</h1>
      <p className="lede">The sample plan below opens a real Astro-hosted checkout configured in your environment.</p>
      <div className="pricing-grid">
        <article className="price-card"><p>Scout</p><strong>Free</strong><span>For evaluating the workflow.</span><ul><li>One workspace</li><li>Weekly review</li><li>Community support</li></ul><button className="secondary-button" disabled>Current plan</button></article>
        <article className="price-card featured"><div className="popular">MOST POPULAR</div><p>Orbit</p><strong>R$ 49<small>/month</small></strong><span>For a small team running a real product.</span><ul><li>Unlimited projects</li><li>Customer health signals</li><li>Priority support</li></ul><CheckoutButton /></article>
      </div>
      <p className="secure-note">Checkout and billing are handled by Astro Engine. Available payment methods depend on your connected provider.</p>
    </main>
  );
}

