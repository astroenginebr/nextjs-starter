import Link from "next/link";

export default function Success() {
  return <main className="message-page"><span className="success-mark">✓</span><p className="eyebrow">CHECKOUT RETURN</p><h1>Thanks for joining Northstar.</h1><p>Payment may still be processing. Product access must be granted by a verified Astro webhook, not by this page.</p><Link className="primary-button" href="/">Back to the demo</Link></main>;
}

