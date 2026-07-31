import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, UnitIllustration } from "@/components/visuals";
import { CITY_PAGES, PHONE_E164, PRODUCT_PAGES, SITE_NAME, absoluteUrl, blurbFor, eyebrowFor, linkLabelFor } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Porta Potty Rentals Across Canada | The Porta Potty Co.",
  alternates: { canonical: "/" },
};

const units = [
  { tag: "Everyday", title: "Standard unit", text: "Dependable, ventilated and fully stocked for job sites and gatherings.", href: "/porta-potty-rental" },
  { tag: "More comfort", title: "Flush & sink unit", text: "A polished upgrade for weddings, VIP zones and hosted events.", href: "/luxury-porta-potty-rental" },
  { tag: "Room to move", title: "Accessible unit", text: "Barrier-free entry, a wider interior and support rails.", href: "/accessible-porta-potty-rental" },
  { tag: "Full-service", title: "Washroom trailer", text: "Private stalls, running water, lighting and climate control.", href: "/washroom-trailer-rental" },
];

export default function HomePage() {
  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME,
        url: absoluteUrl(), telephone: PHONE_E164, areaServed: "Canada",
      }} />
      <section className="home-hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Canada-wide delivery</p>
            <h1>Clean comfort,<br /><em>right where you need it.</em></h1>
            <p className="hero-lead">From a two-unit backyard wedding to a multi-phase construction site, we coordinate the toilets, service schedule, and pickup—without making it complicated.</p>
            <div className="button-row">
              <a className="button" href={`tel:${PHONE_E164}`}>Get a quick quote <span>→</span></a>
              <a className="text-link" href="/porta-potty-rental-near-me">Check my postal code</a>
            </div>
            <div className="trust-row"><span>✓ Freshly serviced</span><span>✓ On-time placement</span><span>✓ Local coordination</span></div>
          </div>
          <div className="hero-visual"><UnitIllustration /></div>
        </div>
      </section>

      <section className="ribbon"><div className="shell ribbon-inner"><strong>Need it soon?</strong><span>Same-day and next-day delivery may be available in your area.</span><Link href="/porta-potty-rental-near-me">Check my postal code →</Link></div></section>

      <section className="section shell">
        <div className="section-heading centered"><p className="eyebrow">Unit options</p><h2>Four ways to make<br /><em>going easier.</em></h2><p>Pick the comfort level that fits your crowd and setting. Not sure? We will talk it through.</p></div>
        <div className="unit-grid">
          {units.map((unit, i) => <Link className={`rental-card tone-${i + 1}`} href={unit.href} key={unit.title}><span className="card-number">0{i + 1}</span><div className="mini-unit" aria-hidden="true"><i /><b /></div><small>{unit.tag}</small><h3>{unit.title}</h3><p>{unit.text}</p><strong>See options →</strong></Link>)}
        </div>
      </section>

      <section className="section split-band">
        <div className="shell story-grid">
          <div><p className="eyebrow">How it works</p><h2>A smoother rental from the first call to final pickup.</h2><p>Most of this comes down to planning. We ask the useful questions up front, then keep delivery, service, and pickup on one schedule.</p><Link className="button button-dark" href="/rentals">Browse rentals</Link></div>
          <ol className="steps">
            <li><span>1</span><div><h3>Tell us about the site</h3><p>Dates, postal code, headcount, access, and how the units will be used.</p></div></li>
            <li><span>2</span><div><h3>Get a right-sized plan</h3><p>We recommend unit types, quantities, placement, and service frequency.</p></div></li>
            <li><span>3</span><div><h3>We deliver and maintain</h3><p>Units arrive stocked and level, with scheduled service when your rental needs it.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="section shell use-section">
        <div className="section-heading"><p className="eyebrow">Popular picks</p><h2>One less thing<br />to worry about.</h2></div>
        <div className="use-grid">
          {PRODUCT_PAGES.slice(1, 6).map((page, i) => <Link href={`/${page.slug}`} className="use-card" key={page.slug}><span>{["♡", "⌂", "♿", "☆", "❄"][i]}</span><div><small>{eyebrowFor(page)}</small><h3>{linkLabelFor(page)}</h3><p>{blurbFor(page)}</p></div><b>↗</b></Link>)}
        </div>
      </section>

      <section className="section locations-preview">
        <div className="shell location-grid">
          <div><p className="eyebrow">Where we deliver</p><h2>Local delivery,<br /><em>coast to coast.</em></h2><p>We serve major Canadian cities and nearby communities. Share your postal code and we will confirm the route.</p><Link className="button button-light" href="/locations">See all cities</Link></div>
          <div className="city-cloud">{CITY_PAGES.slice(0, 18).map((page) => <Link href={`/${page.slug}`} key={page.slug}>{page.area.split(",")[0]}</Link>)}</div>
        </div>
      </section>
    </main>
  );
}
