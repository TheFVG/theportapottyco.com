"use client";

import Link from "next/link";
import { useState } from "react";
import { PHONE_DISPLAY, PHONE_E164, SITE_NAME } from "@/lib/pages";

function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>{SITE_NAME}</span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="top-note">Clean units. Clear timelines. Canada-wide coordination.</div>
      <div className="shell nav-row">
        <Link href="/" aria-label="The Porta Potty Co. home" onClick={() => setOpen(false)}><Brand /></Link>
        <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main navigation">
          <Link href="/rentals" onClick={() => setOpen(false)}>Rental options</Link>
          <Link href="/porta-potty-rental-cost" onClick={() => setOpen(false)}>Pricing</Link>
          <Link href="/locations" onClick={() => setOpen(false)}>Locations</Link>
          <Link href="/porta-potty-rental-near-me" onClick={() => setOpen(false)}>Near me</Link>
        </nav>
        <a className="button button-small nav-call" href={`tel:${PHONE_E164}`}>Call {PHONE_DISPLAY}</a>
        <button className="menu-button" type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-intro">
          <Brand />
          <p>Portable toilet and washroom rentals planned around real sites, real guest counts, and real Canadian weather.</p>
          <a className="button button-light" href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
        </div>
        <div><h2>Rentals</h2><Link href="/porta-potty-rental">Standard units</Link><Link href="/luxury-porta-potty-rental">Luxury units</Link><Link href="/accessible-porta-potty-rental">Accessible units</Link><Link href="/washroom-trailer-rental">Washroom trailers</Link></div>
        <div><h2>Popular needs</h2><Link href="/construction-porta-potty-rental">Construction</Link><Link href="/wedding-porta-potty-rental">Weddings</Link><Link href="/event-porta-potty-rental">Events</Link><Link href="/heated-porta-potty-rental">Winter rentals</Link></div>
        <div><h2>Explore</h2><Link href="/locations">Service areas</Link><Link href="/rentals">Browse rentals</Link><Link href="/porta-potty-rental-cost">Pricing guide</Link><Link href="/porta-potty-rental-near-me">Find your area</Link></div>
      </div>
      <div className="shell footer-base">© {new Date().getFullYear()} {SITE_NAME} Canada · Delivery availability varies by postal code.</div>
    </footer>
  );
}

export function StickyMobileCta() {
  return (
    <aside className="sticky-mobile-cta" aria-label="Call to get a quote">
      <a className="sticky-mobile-cta-call" href={`tel:${PHONE_E164}`}>
        <span>Call for a quote</span>
        <strong>{PHONE_DISPLAY}</strong>
      </a>
    </aside>
  );
}
