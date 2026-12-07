import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <p className="eyebrow">CALM OPERATIONS FOR SMALL SAAS TEAMS</p>
        <h1>One clear place to run your product.</h1>
        <p className="lede">Northstar turns customer signals, releases, and recurring work into a focused weekly operating rhythm.</p>
        <div className="hero-actions"><Link className="primary-button" href="/plans">See plans</Link><a className="text-link" href="#product">Explore the product →</a></div>
        <div className="product-window" id="product">
          <div className="window-bar"><span></span><span></span><span></span><small>northstar.app / overview</small></div>
          <div className="dashboard-grid">
            <article><small>Weekly pulse</small><strong>84%</strong><div className="meter"><i /></div></article>
            <article><small>Customer health</small><strong>Stable</strong><p>12 accounts need a reply</p></article>
            <article className="wide"><small>Today</small><ul><li><span>Review onboarding notes</span><b>09:30</b></li><li><span>Ship billing improvements</span><b>13:00</b></li><li><span>Founder weekly review</span><b>16:30</b></li></ul></article>
          </div>
        </div>
      </section>
      <section className="proof"><p>Built for founders who want less operational noise.</p><div><span>Customer signals</span><span>Weekly planning</span><span>Team follow-through</span></div></section>
    </main>
  );
}

