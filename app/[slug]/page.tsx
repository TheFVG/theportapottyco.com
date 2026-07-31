import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, UnitIllustration } from "@/components/visuals";
import { PAGES, PHONE_DISPLAY, PHONE_E164, SITE_NAME, absoluteUrl, blurbFor, cleanTitle, eyebrowFor, faqHeadingFor, faqsFor, getPage, introFor, linkLabelFor, locationName, relatedPages } from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  const description = `${introFor(page)} Call ${PHONE_DISPLAY} to check availability.`;
  return {
    title: page.title,
    description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title: page.title, description, url: absoluteUrl(page.slug), type: "website" },
  };
}

function Pricing() {
  return (
    <section className="section price-section">
      <div className="shell">
        <div className="section-heading"><p className="eyebrow">Planning ranges</p><h2>What shapes your price</h2><p>These ranges help you plan. Your actual quote depends on delivery distance, rental length, and how often units need servicing.</p></div>
        <div className="price-grid">
          <article><span>STANDARD UNIT</span><h3>$140–$250<small> / weekend</small></h3><p>Short event rental with delivery and pickup in a typical service area.</p></article>
          <article><span>MONTHLY SITE UNIT</span><h3>$180–$350<small> / month</small></h3><p>Longer-term rental before delivery and recurring weekly service.</p></article>
          <article><span>DELUXE / FLUSH</span><h3>$250–$450<small> / weekend</small></h3><p>Upgraded standalone unit with flushing toilet and handwash sink.</p></article>
        </div>
        <p className="price-note">Sample Canadian ranges only. Taxes, fuel zones, servicing, damage waivers, and seasonal demand can change the final number.</p>
      </div>
    </section>
  );
}

export default async function SeoPage({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  const place = locationName(page);
  const faqs = faqsFor(page);
  const related = relatedPages(page);
  const isLocal = page.kind === "city" || page.kind === "province";

  const schemas = [
    {
      "@context": "https://schema.org", "@type": "Service", name: cleanTitle(page.title),
      serviceType: page.keyword, provider: { "@type": "Organization", name: SITE_NAME, telephone: PHONE_E164 },
      areaServed: page.area, url: absoluteUrl(page.slug), description: introFor(page),
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl() },
        { "@type": "ListItem", position: 2, name: page.kind === "city" ? "Locations" : "Rentals", item: absoluteUrl(page.kind === "city" ? "locations" : "rentals") },
        { "@type": "ListItem", position: 3, name: cleanTitle(page.title), item: absoluteUrl(page.slug) },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
    },
  ];

  return (
    <main>
      <JsonLd data={schemas} />
      <section className={`detail-hero kind-${page.kind}`}>
        <div className="shell">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href={page.kind === "city" ? "/locations" : "/rentals"}>{page.kind === "city" ? "Locations" : "Rentals"}</Link><span>/</span><b>{place}</b></nav>
          <div className="detail-grid">
            <div className="detail-copy">
              <p className="eyebrow">{eyebrowFor(page)}</p>
              <h1>{cleanTitle(page.title)}</h1>
              <p className="hero-lead">{introFor(page)}</p>
              <div className="button-row"><a className="button" href={`tel:${PHONE_E164}`}>Call for a quote <span>→</span></a><a className="text-link" href="/porta-potty-rental-cost">See typical prices</a></div>
              <div className="trust-row"><span>✓ Stocked on arrival</span><span>✓ Flexible rental terms</span><span>✓ Scheduled service</span></div>
            </div>
            <div className="detail-aside"><UnitIllustration compact /></div>
          </div>
        </div>
      </section>

      {isLocal && <section className="local-strip"><div className="shell local-strip-grid"><div><small>Area</small><strong>{page.area}</strong></div><div><small>Typical uses</small><strong>Sites · Events · Seasonal work</strong></div><div><small>Next step</small><strong>Confirm your postal code</strong></div><a href={`tel:${PHONE_E164}`}>Call to check timing →</a></div></section>}
      {page.kind === "pricing" && <Pricing />}

      <section className="section shell">
        <div className="content-split">
          <div className="section-heading"><p className="eyebrow">What you get</p><h2>Everything your site needs. Nothing it doesn’t.</h2><p>We match the equipment and service schedule to how the site is actually used—not a one-size package.</p></div>
          <div className="feature-list">
            <article><span>01</span><div><h3>Clean equipment</h3><p>Sanitized, inspected units arrive stocked with toilet tissue and the supplies included in your quote.</p></div></article>
            <article><span>02</span><div><h3>Thoughtful placement</h3><p>We plan for safe truck access, level ground, user convenience, privacy, and any accessibility requirements.</p></div></article>
            <article><span>03</span><div><h3>Service that fits</h3><p>Short events may only need delivery and pickup. Active sites can add recurring pump-outs, cleaning, and restocking.</p></div></article>
          </div>
        </div>
      </section>

      <section className="section plan-band">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Before you call</p><h2>Five details that help<br /><em>us quote faster.</em></h2></div>
          <div className="planning-grid">
            {[
              ["01", "Postal code", `Where in ${place} the units will be placed.`],
              ["02", "Dates", "Delivery, active rental period, and preferred pickup."],
              ["03", "Headcount", "Guests, workers per shift, or expected public traffic."],
              ["04", "Site access", "Surface type, gates, delivery hours, and truck approach."],
              ["05", "Comfort level", "Standard, accessible, flushing, heated, or trailer."],
            ].map(([n, title, text]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading"><p className="eyebrow">Also worth a look</p><h2>Related pages</h2></div>
        <div className="related-grid">{related.map((item) => <Link href={`/${item.slug}`} key={item.slug}><h3>{linkLabelFor(item)}</h3><p>{blurbFor(item)}</p><span>Details →</span></Link>)}</div>
      </section>

      <section className="section faq-band">
        <div className="shell faq-grid"><div><p className="eyebrow">FAQ</p><h2>{faqHeadingFor(page)}</h2><p>Still have questions? Call {PHONE_DISPLAY} and walk through your site with someone on our team.</p></div><div>{faqs.map((faq) => <details key={faq.q}><summary>{faq.q}<span>+</span></summary><p>{faq.a}</p></details>)}</div></div>
      </section>
    </main>
  );
}
