import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/outfit";
import "@fontsource-variable/noto-sans-sinhala";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { STORE_CONFIG } from "@/lib/config";
import { SiteChrome } from "@/components/SiteChrome";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://paintzone.lk"),
  title: `${STORE_CONFIG.name} | Architectural Paints, Coatings & Hardware in Delgoda`,
  description:
    "Paintzone.lk at 338/C, New Kandy Road, Delgoda, Sri Lanka. Explore interior and exterior paints, wood coatings, waterproofing, brushes, rollers, and hardware essentials.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: `${STORE_CONFIG.name} — Delgoda, Sri Lanka`,
    description: STORE_CONFIG.taglineSinhala,
    type: "website",
    locale: "en_LK",
    images: [
      {
        url: "/images/paintzone-logo-og.png",
        width: 2048,
        height: 2048,
        alt: "Paintzone.lk — The Art of Luxury Spaces",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    name: STORE_CONFIG.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: "338/C, New Kandy Road",
      addressLocality: "Delgoda",
      addressCountry: "LK",
    },
    telephone: STORE_CONFIG.primaryPhone,
    email: STORE_CONFIG.email,
    hasMap: STORE_CONFIG.googleMapsUrl,
  };

  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#F4F7FC] text-[#0F172A] min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[#FFC20E] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0A2463]"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <CartProvider>
          <SiteChrome>
            <AnnouncementBar />
            <Navbar />
          </SiteChrome>
          <main id="main" className="flex-1">{children}</main>
          <SiteChrome>
            <Footer />
            <CartDrawer />
            <WhatsAppFloat />
          </SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
