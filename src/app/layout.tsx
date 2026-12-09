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
import { SITE_URL, businessSchema } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { SiteChrome } from "@/components/SiteChrome";
import { ScrollProgress } from "@/components/motion/ScrollProgress";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Paintzone.lk | Paint Shop in Delgoda: Dulux, Multilac, Nippon Prices",
    template: "%s | Paintzone.lk Delgoda",
  },
  description:
    "Paint and hardware shop at 338/C New Kandy Road, Delgoda, Sri Lanka. Dulux, Multilac, Nippon Paint, Causeway, WAPP and Thames paints below MRP: emulsion, weather shield, enamel, waterproofing, roofing paint, primers and wall fillers. Order on WhatsApp 077 958 8885.",
  applicationName: STORE_CONFIG.name,
  keywords: [
    "paint shop Delgoda", "paint prices Sri Lanka", "Dulux price Sri Lanka", "Multilac price list", "Nippon paint price Sri Lanka",
    "waterproofing paint Sri Lanka", "roof paint Sri Lanka", "wall filler price", "enamel paint price", "hardware shop Delgoda", "Gampaha paint shop", "තීන්ත කඩ දෙල්ගොඩ",
  ],
  alternates: { canonical: "/" },
  icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/apple-icon.png" },
  openGraph: {
    siteName: STORE_CONFIG.name,
    title: "Paintzone.lk: Paint & Hardware Shop in Delgoda, Sri Lanka",
    description: "Dulux, Multilac, Nippon, Causeway, WAPP and Thames paints below MRP. Colour tinting and WhatsApp ordering.",
    url: "/",
    type: "website",
    locale: "en_LK",
    alternateLocale: ["si_LK"],
    images: [{ url: "/images/paintzone-logo-og.png", width: 2048, height: 2048, alt: "Paintzone.lk" }],
  },
  twitter: { card: "summary_large_image", title: "Paintzone.lk: Paint Shop in Delgoda", description: "Paint prices below MRP. Order on WhatsApp 077 958 8885.", images: ["/images/paintzone-logo-og.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  category: "shopping",
  other: { "geo.region": "LK-12", "geo.placename": "Delgoda" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {

  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#F4F7FC] text-[#0F172A] min-h-screen flex flex-col">
        <JsonLd
          data={[
            businessSchema(),
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: STORE_CONFIG.name,
              inLanguage: ["en-LK", "si-LK"],
              publisher: { "@id": `${SITE_URL}/#store` },
              potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/products?q={search_term_string}`, "query-input": "required name=search_term_string" },
            },
          ]}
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
