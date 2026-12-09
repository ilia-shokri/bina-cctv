import type { Metadata, Viewport } from "next";
import "@fontsource-variable/vazirmatn";
import "./globals.css";
import { site } from "@/data/site-data";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCall } from "@/components/StickyCall";
import { JsonLd, Motion } from "@/components/ui";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1d5fd8" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `نصب دوربین مداربسته و دزدگیر در تهران | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "fa_IR", siteName: site.name, url: site.url },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: site.name,
            url: site.url,
            telephone: `+98${site.phone.replace(/^0/, "")}`,
            image: `${site.url}/hero-bg.jpg`,
            description: site.description,
            areaServed: { "@type": "City", name: "تهران" },
            address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: "تهران", addressCountry: "IR" },
          }}
        />
        <Motion>
          <Header />
          <main>{children}</main>
          <Footer />
          <StickyCall />
        </Motion>
      </body>
    </html>
  );
}
