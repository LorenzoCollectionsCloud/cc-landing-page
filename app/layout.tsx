import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { UtmCapture } from "@/components/analytics/UtmCapture";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import { ConsentScripts } from "@/components/consent/ConsentScripts";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/seo/metadata";
import "./globals.css";

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Collections Cloud | Debt Recovery & Credit Control Software",
    template: "%s | Collections Cloud",
  },
  description:
    "Compliant, legally backed credit control and debt recovery software for UK SMEs. Automate invoice chasing, recover unpaid invoices and protect cash flow.",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  email: site.email,
  telephone: site.phoneInternational,
  vatID: `GB ${site.vatNumber}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${roboto.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ConsentProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <CookieBanner />
          <ConsentScripts />
          <UtmCapture />
        </ConsentProvider>
        <JsonLd data={organizationJsonLd} />
      </body>
    </html>
  );
}
