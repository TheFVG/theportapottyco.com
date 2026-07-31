import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { SiteFooter, SiteHeader, StickyMobileCta } from "@/components/site-chrome";
import { absoluteUrl, SITE_NAME } from "@/lib/pages";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl()),
  title: { default: "Porta Potty Rentals Across Canada | The Porta Potty Co.", template: "%s" },
  description: "Clean portable toilets, washroom trailers, delivery, scheduled service, and pickup across Canada. Call for a fast local quote.",
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: SITE_NAME,
    title: "The Porta Potty Co. | Clean Rentals, Delivered",
    description: "Portable toilets and washroom trailers for Canadian sites and events.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${sans.variable} ${serif.variable}`}>
      <body><SiteHeader />{children}<SiteFooter /><StickyMobileCta /></body>
    </html>
  );
}
