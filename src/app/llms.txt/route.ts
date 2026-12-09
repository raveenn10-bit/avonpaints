import { STORE_CONFIG } from "@/lib/config";
import { CATEGORIES, FAQS, PRODUCTS, SITE_URL, offerRows, specsOf } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${STORE_CONFIG.name} (Avon Paint & Hardware)`,
    "",
    `> Paint shop and hardware store at ${STORE_CONFIG.address}. Sells Dulux, Multilac, Nippon Paint, Asian Paints Causeway, WAPP, Thames, SF and Universal paints below MRP, with colour tinting and WhatsApp ordering.`,
    "",
    `- Website: ${SITE_URL}`,
    `- Phone / WhatsApp: ${STORE_CONFIG.primaryPhone} (+94 77 958 8885), ${STORE_CONFIG.secondaryPhone}`,
    `- Email: ${STORE_CONFIG.email}`,
    `- Map: ${STORE_CONFIG.googleMapsUrl}`,
    `- Hours: ${STORE_CONFIG.verifiedHoursNote}`,
    "- Prices are in Sri Lankan Rupees (LKR). MRP and the shop's discounted selling price are listed; confirm stock and tinting before purchase.",
    "",
    "## Pages",
    `- [All products](${SITE_URL}/products)`,
    `- [Colour cards: Dulux, Multilac, Nippon](${SITE_URL}/colours)`,
    `- [Special offers](${SITE_URL}/offers)`,
    `- [Contact & location](${SITE_URL}/contact)`,
    "",
    "## FAQ",
    ...FAQS.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ];
  for (const c of CATEGORIES) {
    const items = PRODUCTS.filter((p) => p.categorySlug === c.slug && offerRows(p).length);
    if (!items.length) continue;
    lines.push(`## ${c.name}`, "");
    for (const p of items) {
      lines.push(`### [${p.name}](${SITE_URL}/products/${p.slug})`, `Brand: ${p.brand}. ${p.shortDesc}`);
      for (const o of offerRows(p)) lines.push(`- ${o.size} ${o.finish}: Rs. ${o.price.toLocaleString("en-LK")} (MRP Rs. ${o.mrp.toLocaleString("en-LK")})`);
      const s = Object.entries(specsOf(p)).filter(([, v]) => v);
      if (s.length) lines.push(...s.map(([k, v]) => `- ${k}: ${v}`));
      lines.push("");
    }
  }
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
