import type { Metadata } from "next";
import Link from "next/link";
import "./styles.css";

export const metadata: Metadata = {
  title: "Northstar — Astro Engine Next.js starter",
  description: "A production-minded SaaS checkout starter powered by Astro Engine.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/"><span>✦</span> Northstar</Link>
          <nav aria-label="Main navigation"><Link href="/plans">Plans</Link><a href="https://astroengine.com.br/docs/">Astro docs</a></nav>
        </header>
        {children}
        <footer><span>Northstar demo</span><span>Payments powered by Astro Engine</span></footer>
      </body>
    </html>
  );
}

