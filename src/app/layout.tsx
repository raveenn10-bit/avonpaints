import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/noto-sans-sinhala";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { STORE_CONFIG } from "@/lib/config";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

export const viewport: Viewport = {
  themeColor: "#15343D",
};

export const metadata: Metadata = {
  title: `${STORE_CONFIG.name} | Architectural Paints, Coatings & Hardware in Delgoda`,
  description:
    "Avon Paint & Hardware at 338/C, New Kandy Road, Delgoda, Sri Lanka. Explore interior & exterior paints, wood coatings, waterproofing, brushes, rollers, and hardware essentials.",
  openGraph: {
    title: `${STORE_CONFIG.name} — Delgoda, Sri Lanka`,
    description: STORE_CONFIG.taglineSinhala,
    type: "website",
    locale: "en_LK",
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
      <body className="font-sans antialiased bg-[#FAF8F4] text-[#202529] min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[#D8C09D] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#15343D]"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <CartProvider>
          <AnnouncementBar />
          <Navbar />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  );
}
