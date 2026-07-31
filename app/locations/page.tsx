import type { Metadata } from "next";
import Link from "next/link";
import { CITY_PAGES, PROVINCE_PAGES } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Porta Potty Rental Locations Across Canada",
  description: "City and province pages for delivery across Ontario, Alberta, British Columbia, the Prairies, and Atlantic Canada.",
  alternates: { canonical: "/locations" },
};

const provinceName = (area: string) => {
  const code = area.split(", ")[1];
  return ({ ON: "Ontario", AB: "Alberta", BC: "British Columbia", MB: "Manitoba", SK: "Saskatchewan", NS: "Nova Scotia" } as Record<string, string>)[code] || "Canada";
};

const groups = ["Ontario", "Alberta", "British Columbia", "Manitoba", "Saskatchewan", "Nova Scotia"];

export default function LocationsPage() {
  return (
    <main>
      <section className="index-hero location-hero"><div className="shell"><p className="eyebrow">Where we deliver</p><h1>Find your city<br /><em>or province.</em></h1><p>Pick a location below, then call with your postal code to confirm inventory and timing.</p><div className="province-pills">{PROVINCE_PAGES.map((page) => <Link href={`/${page.slug}`} key={page.slug}>{page.area} →</Link>)}</div></div></section>
      <section className="section shell">
        <div className="location-list">
          {groups.map((province) => {
            const cities = CITY_PAGES.filter((page) => provinceName(page.area) === province);
            if (!cities.length) return null;
            return <section key={province}><div><small>PROVINCE</small><h2>{province}</h2><span>{cities.length} location{cities.length > 1 ? "s" : ""}</span></div><div>{cities.map((page) => <Link href={`/${page.slug}`} key={page.slug}><span>{page.area.split(",")[0]}</span><b>↗</b></Link>)}</div></section>;
          })}
        </div>
      </section>
    </main>
  );
}
