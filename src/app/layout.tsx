import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCta } from "@/components/FloatingCta";
import { JsonLd } from "@/components/JsonLd";
import { site, absoluteUrl } from "@/lib/site";
import { allServices, destinations } from "@/lib/data";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Mountain Miles Holiday | Travel Agency & Taxi Service in Dehradun, Uttarakhand",
    template: "%s | Mountain Miles Holiday",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "travel agency in Dehradun",
    "taxi service in Dehradun",
    "Char Dham Yatra package",
    "Uttarakhand tour packages",
    "Dehradun airport taxi",
    "Kedarnath tour package",
    "Kashmir holiday packages",
    "Himachal tour packages",
    "Tempo Traveller in Dehradun",
    "outstation cab Dehradun",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: site.url,
    title: "Mountain Miles Holiday | Travel Agency & Taxi Service in Dehradun",
    description: site.description,
    images: [{ url: site.ogImage, alt: "Kedarnath temple, Uttarakhand" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mountain Miles Holiday | Travel Agency & Taxi Service in Dehradun",
    description: site.description,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: true, address: true, email: true },
  category: "travel",
};

export const viewport: Viewport = {
  themeColor: "#0b3432",
  width: "device-width",
  initialScale: 1,
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "TaxiService"],
  "@id": `${site.url}/#business`,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  telephone: site.phoneE164,
  email: site.email,
  image: absoluteUrl(site.ogImage),
  logo: absoluteUrl("/icon.svg"),
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: destinations.map((d) => ({ "@type": "Place", name: d.name })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Travel and taxi services",
    itemListElement: allServices.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s },
    })),
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phoneE164,
    contactType: "reservations",
    areaServed: "IN",
    availableLanguage: ["en", "hi"],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: "en-IN",
  publisher: { "@id": `${site.url}/#business` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${fraunces.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-pine-900"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingCta />
        <JsonLd data={[businessJsonLd, websiteJsonLd]} />
      </body>
    </html>
  );
}
