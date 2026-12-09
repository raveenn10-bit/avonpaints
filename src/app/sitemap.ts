import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS, SITE_URL, abs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number][] = [["", 1], ["/products", 0.9], ["/colours", 0.8], ["/offers", 0.8], ["/categories", 0.7], ["/brands", 0.6], ["/about", 0.5], ["/contact", 0.7]];
  return [
    ...pages.map(([r, priority]) => ({ url: `${SITE_URL}${r}`, lastModified: now, changeFrequency: "weekly" as const, priority })),
    ...CATEGORIES.map((c) => ({ url: `${SITE_URL}/products?category=${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...PRODUCTS.map((p) => ({ url: `${SITE_URL}/products/${p.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8, images: [abs(p.image)] })),
  ];
}
