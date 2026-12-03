import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://avonpainthardware.lk";
  const staticRoutes = ["", "/products", "/categories", "/brands", "/colours", "/offers", "/about", "/contact", "/cart"];
  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })),
    ...PRODUCTS.map((p) => ({
      url: `${baseUrl}/products/${p.slug}`,
      lastModified: new Date(),
    })),
  ];
}
