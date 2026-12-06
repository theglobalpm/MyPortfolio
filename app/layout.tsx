import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/content";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollGlow } from "@/components/ScrollGlow";
import "./globals.css";

const description = site.intro;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.siteUrl),
  title: {
    default: `${site.name} — ${site.title}`,
    template: `%s · ${site.name}`,
  },
  description,
  keywords: [
    "Product Manager",
    "Product Owner",
    "Product Management portfolio",
    "Billing and payments",
    "Performance management",
    "SaaS subscriptions",
    "Digital transformation",
    "AI products",
    "Nairobi",
    "Kenya",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.title}`,
    description,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.title}`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090B",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.title,
    url: process.env.NEXT_PUBLIC_SITE_URL || site.siteUrl,
    address: { "@type": "PostalAddress", addressLocality: site.location },
    sameAs: site.links.map((l) => l.href).filter((h) => !h.includes("REPLACE")),
  };

  return (
    <html lang="en-GB" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="backdrop" aria-hidden="true" />
        <ScrollGlow />
        <SiteHeader name={site.name} cvPath={site.showCv ? site.cv.path : undefined} />
        <main id="main">{children}</main>
        <SiteFooter />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </body>
    </html>
  );
}
