import type { Metadata } from "next";
import "./globals.css";
import ToastProvider from "../components/ToastContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { getContentServer } from "../lib/content-server";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContentServer();
  return {
    title: {
      default: content.seo.defaultTitle,
      template: content.seo.titleTemplate,
    },
    description: content.seo.description,
    keywords: content.seo.keywords,
    authors: content.seo.authors.map((a) => ({ name: a })),
    creator: content.seo.creator,
    publisher: content.seo.publisher,
    openGraph: {
      type: "website",
      url: content.seo.siteUrl,
      siteName: content.seo.siteName,
      title: content.seo.defaultTitle,
      description: content.seo.description,
      images: [
        {
          url: content.seo.ogImage,
          width: 1200,
          height: 630,
          alt: `${content.seo.siteName} Logo`,
        },
      ],
      locale: content.seo.locale,
    },
    twitter: {
      card: "summary_large_image",
      site: content.seo.twitterSite,
      title: content.seo.defaultTitle,
      description: content.seo.description,
      images: [content.seo.ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getContentServer();

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: content.seo.jsonLd.name,
    url: content.seo.jsonLd.url,
    logo: content.seo.jsonLd.logo,
    description: content.seo.jsonLd.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: content.seo.jsonLd.streetAddress,
      addressLocality: content.seo.jsonLd.addressLocality,
      addressRegion: content.seo.jsonLd.addressRegion,
      postalCode: content.seo.jsonLd.postalCode,
      addressCountry: content.seo.jsonLd.addressCountry,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: content.seo.jsonLd.telephone,
        contactType: "sales",
        email: content.seo.jsonLd.emailSales,
        areaServed: "IN",
        availableLanguage: ["en"],
      },
      {
        "@type": "ContactPoint",
        telephone: content.seo.jsonLd.telephone,
        contactType: "support",
        email: content.seo.jsonLd.emailInfo,
        areaServed: "IN",
        availableLanguage: ["en"],
      },
    ],
    sameAs: [
      content.seo.jsonLd.facebook,
      content.seo.jsonLd.instagram,
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Construction Chemicals",
      description: "Tile adhesives, PU adhesives, epoxy systems, grouts, waterproofing, and wall putty.",
    },
  };

  return (
    <html lang="en">
      <body className="font-sans antialiased text-ink">
        <ToastProvider>
          <Navbar />
          {children}
          <WhatsAppButton />
          {/* Structured data */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        </ToastProvider>
      </body>
    </html>
  );
}
