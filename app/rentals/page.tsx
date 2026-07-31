import type { Metadata } from "next";
import Link from "next/link";
import { NATIONAL_PAGES, PRICE_PAGES, PRODUCT_PAGES, blurbFor, linkLabelFor } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Portable Toilet & Washroom Rental Options | The Porta Potty Co.",
  description: "Standard, luxury, accessible, and trailer options for job sites and events across Canada.",
  alternates: { canonical: "/rentals" },
};

const groups = [
  { title: "Getting started", text: "New to renting? These guides cover the basics.", pages: NATIONAL_PAGES },
  { title: "By unit or occasion", text: "Pick the setup that fits your site, guests, and season.", pages: PRODUCT_PAGES },
  { title: "Costs", text: "What to expect before you call for a quote.", pages: PRICE_PAGES },
];

export default function RentalsPage() {
  return (
    <main>
      <section className="index-hero"><div className="shell"><p className="eyebrow">Rentals</p><h1>Pick the setup that<br /><em>fits your site.</em></h1><p>Guides, unit types, and pricing notes in one place.</p></div></section>
      {groups.map((group, index) => <section className={`section ${index % 2 ? "index-tint" : ""}`} key={group.title}><div className="shell index-group"><div><span>0{index + 1}</span><h2>{group.title}</h2><p>{group.text}</p></div><div className="index-links">{group.pages.map((page) => <Link href={`/${page.slug}`} key={page.slug}><h3>{linkLabelFor(page)}</h3><p>{blurbFor(page)}</p><b>→</b></Link>)}</div></div></section>)}
    </main>
  );
}
