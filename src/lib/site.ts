import { PRODUCTS, CATEGORIES, type Product } from "@/data/catalog";
import { STORE_CONFIG } from "@/lib/config";

/** Public site URL. Set NEXT_PUBLIC_SITE_URL once the paintzone.lk domain is connected. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://avonpaints.vercel.app")
).replace(/\/$/, "");

export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`);

type Priced = Product & { prices?: Record<string, { white?: number; colours?: number; whiteSale?: number; coloursSale?: number }>; discountPct?: number; specs?: Record<string, string | undefined> };

/** Selling price (LKR) per size/finish, using the same rules as the website price tags. */
export function offerRows(p: Product) {
  const q = p as Priced;
  const out: { size: string; finish: string; mrp: number; price: number }[] = [];
  if (!q.prices) return out;
  const d = q.discountPct ?? 0;
  for (const size of p.sizes) {
    const r = q.prices[size];
    if (!r) continue;
    if (r.white) out.push({ size, finish: "Brilliant White", mrp: r.white, price: Math.round(r.whiteSale ?? r.white * (1 - d / 100)) });
    if (r.colours) out.push({ size, finish: "Colours", mrp: r.colours, price: Math.round(r.coloursSale ?? r.colours * (1 - d / 100)) });
  }
  return out;
}

export const specsOf = (p: Product) => (p as Priced).specs || {};
export const categoryName = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.name || slug;

export const BUSINESS_ID = `${SITE_URL}/#store`;

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["HardwareStore", "Store"],
    "@id": BUSINESS_ID,
    name: STORE_CONFIG.name,
    alternateName: ["Paintzone", "Avon Paint & Hardware", "Avon Paints Delgoda"],
    description:
      "Paint shop and hardware store in Delgoda, Sri Lanka selling Dulux, Multilac, Nippon Paint, Asian Paints Causeway, WAPP and Thames paints: emulsions, weather shield, enamel, waterproofing, roofing paints, primers and wall fillers, with colour tinting and WhatsApp ordering.",
    url: SITE_URL,
    logo: abs("/images/paintzone-logo-og.png"),
    image: abs("/images/paintzone-logo-og.png"),
    telephone: STORE_CONFIG.primaryPhoneTel,
    email: STORE_CONFIG.email,
    priceRange: "Rs. 700 - Rs. 76,000",
    currenciesAccepted: "LKR",
    address: { "@type": "PostalAddress", streetAddress: "338/C, New Kandy Road", addressLocality: "Delgoda", addressRegion: "Western Province", addressCountry: "LK" },
    hasMap: STORE_CONFIG.googleMapsUrl,
    areaServed: ["Delgoda", "Gampaha", "Kadawatha", "Kiribathgoda", "Ragama", "Ja-Ela", "Biyagama", "Kelaniya", "Western Province, Sri Lanka"].map((n) => ({ "@type": "Place", name: n })),
    contactPoint: [
      { "@type": "ContactPoint", telephone: STORE_CONFIG.primaryPhoneTel, contactType: "sales", areaServed: "LK", availableLanguage: ["Sinhala", "English"] },
      { "@type": "ContactPoint", telephone: STORE_CONFIG.secondaryPhoneTel, contactType: "customer service", areaServed: "LK", availableLanguage: ["Sinhala", "English"] },
    ],
    brand: ["Dulux", "Multilac", "Nippon Paint", "Asian Paints Causeway", "WAPP", "Thames", "SF", "Universal Paints"].map((n) => ({ "@type": "Brand", name: n })),
    knowsAbout: ["House painting", "Paint colour matching", "Waterproofing", "Roof painting", "Wood and metal enamel", "Wall preparation"],
  };
}

export const FAQS: { q: string; a: string }[] = [
  { q: "Where is Paintzone.lk located?", a: `Paintzone.lk (Avon Paint & Hardware) is at ${STORE_CONFIG.address}. Call ${STORE_CONFIG.primaryPhone} or message us on WhatsApp.` },
  { q: "Which paint brands does Paintzone.lk sell?", a: "Dulux, Multilac, Nippon Paint, Asian Paints Causeway, WAPP, Thames, SF and Universal Paints, plus brushes, rollers and hardware." },
  { q: "Do you give discounts on paint?", a: "Yes. Most paints are sold below MRP. Each product page shows the MRP and the current discounted price for every pack size." },
  { q: "Can I order a colour from the Dulux, Multilac or Nippon colour card?", a: "Yes. Pick a shade on the Colours page, choose the size and send the order on WhatsApp. We tint the colour at the shop." },
  { q: "Which paint is best for waterproofing walls and roofs in Sri Lanka?", a: "For exterior walls choose Dulux AquaTech Damp Protect, Asian Paints Causeway Aqua Safe or Multilac 3 in 1. For roofs, terraces and parapet walls, WAPP and Thames Aquaseale are popular. For roof tiles and sheets use Dulux Weathershield Roof or Nippon Roofing Paint." },
  { q: "What should I apply before painting a new wall?", a: "Let new plaster cure, apply a wall filler (for example Dulux, Multilac or Causeway) for a smooth surface, then an alkali resistant primer or sealer such as Dulux Exterior/Interior Sealer or Multilac 3 in 1 Speed Primer, then 2 top coats." },
  { q: "How do I order?", a: `Add products to the inquiry cart and send it on WhatsApp (${STORE_CONFIG.primaryPhone}), or call us. We confirm stock, colour and the final price before you pay.` },
];

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function productSchema(p: Product) {
  const offers = offerRows(p);
  const s = specsOf(p);
  const props = Object.entries(s).filter(([, v]) => v).map(([k, v]) => ({ "@type": "PropertyValue", name: k[0].toUpperCase() + k.slice(1), value: v }));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": abs(`/products/${p.slug}#product`),
    name: p.name,
    description: p.shortDesc,
    image: abs(p.image),
    brand: { "@type": "Brand", name: p.brand },
    category: p.category,
    sku: p.id,
    url: abs(`/products/${p.slug}`),
    ...(props.length ? { additionalProperty: props } : {}),
    ...(offers.length
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "LKR",
            lowPrice: Math.min(...offers.map((o) => o.price)),
            highPrice: Math.max(...offers.map((o) => o.price)),
            offerCount: offers.length,
            availability: "https://schema.org/InStock",
            seller: { "@id": BUSINESS_ID },
            offers: offers.map((o) => ({
              "@type": "Offer",
              name: `${p.name} ${o.size} ${o.finish}`,
              price: o.price,
              priceCurrency: "LKR",
              availability: "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
              url: abs(`/products/${p.slug}`),
              seller: { "@id": BUSINESS_ID },
            })),
          },
        }
      : {}),
  };
}

export const crumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

export { PRODUCTS, CATEGORIES };
