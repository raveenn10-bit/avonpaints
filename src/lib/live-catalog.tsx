"use client";
import { PRODUCT_IMAGES } from "@/data/product-images";

import { useEffect, useState } from "react";
import { PRODUCTS, type Product } from "@/data/catalog";
import { API_URL } from "./api";

type ApiVariant = { size: string; colour: string; mrp: number | null; retail: number | null; in_stock: number };
type ApiProduct = {
  id: string; slug: string; name: string; image: string | null; brand: string | null; category: string | null; category_slug: string | null;
  details: Record<string, unknown>; variants: ApiVariant[];
};

let cache: Product[] | null = null;
let pending: Promise<Product[]> | null = null;

const slugCat = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function merge(api: ApiProduct[]): Product[] {
  const bySlug = new Map(api.map((p) => [p.slug, p]));
  const out: Product[] = PRODUCTS.map((p) => {
    const a = bySlug.get(p.slug);
    return a ? apply(p, a) : p;
  });
  for (const a of api) {
    if (PRODUCTS.some((p) => p.slug === a.slug)) continue;
    const d = a.details || {};
    const sizes = (Array.isArray(d.sizes) && d.sizes.length ? (d.sizes as string[]) : Array.from(new Set(a.variants.map((v) => v.size))));
    const base: Product = {
      id: a.id, slug: a.slug, name: a.name, brand: a.brand || "Other",
      category: a.category || "Others", categorySlug: a.category_slug || slugCat(a.category || "others"), subCategory: String(d.subCategory || ""),
      image: (a.image && !a.image.startsWith("/images/packshots/") ? a.image : PRODUCT_IMAGES[a.id]) || a.image || "/images/packshots/pending.webp", sizes: sizes.length ? sizes : ["1L"],
      colors: Array.isArray(d.colors) && d.colors.length ? (d.colors as Product["colors"]) : [{ name: "Brilliant White", hex: "#FFFFFF" }],
      isFeatured: !!d.isFeatured, isNewArrival: d.isNewArrival !== false, isOffer: !!d.isOffer,
      priceLabel: "Contact for Price", shortDesc: String(d.shortDesc || d.description || ""), demoNote: "Contact Paintzone.lk to confirm stock and pricing.",
      specs: (d.specs as Product["specs"]) || undefined,
    };
    out.push(apply(base, a));
  }
  return out;
}

function apply(p: Product, a: ApiProduct): Product {
  const d = a.details || {};
  const prices: NonNullable<Product["prices"]> = {};
  for (const v of a.variants) {
    if (v.mrp == null && v.retail == null) continue;
    const row = (prices[v.size] ||= {});
    const key = /white/i.test(v.colour) || v.colour === "" ? "white" : "colours";
    const mrp = (v.mrp ?? v.retail)! / 100, sale = (v.retail ?? v.mrp)! / 100;
    row[key] = mrp;
    row[key === "white" ? "whiteSale" : "coloursSale"] = sale;
  }
  const hasPrices = Object.keys(prices).length > 0;
  return {
    ...p,
    name: a.name || p.name,
    // Imported legacy packshot paths never override the new product images; admin uploads (R2 URLs) still do.
    image: a.image && !a.image.startsWith("/images/packshots/") ? a.image : p.image,
    shortDesc: typeof d.shortDesc === "string" && d.shortDesc ? d.shortDesc : typeof d.description === "string" && d.description ? d.description : p.shortDesc,
    isFeatured: typeof d.isFeatured === "boolean" ? d.isFeatured : p.isFeatured,
    isNewArrival: typeof d.isNewArrival === "boolean" ? d.isNewArrival : p.isNewArrival,
    isOffer: typeof d.isOffer === "boolean" ? d.isOffer : p.isOffer,
    specs: (d.specs as Product["specs"]) && Object.keys(d.specs as object).length ? (d.specs as Product["specs"]) : p.specs,
    prices: hasPrices ? prices : p.prices,
    discountPct: hasPrices ? 0 : p.discountPct,
  };
}

export function loadCatalog(): Promise<Product[]> {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = fetch(API_URL + "/public/catalog")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j: { products: ApiProduct[] }) => (cache = merge(j.products || [])))
      .catch(() => (cache = PRODUCTS));
  }
  return pending;
}

/** Website products: live data from the admin (API), falling back to the built-in catalogue. */
export function useLiveProducts(): { products: Product[]; ready: boolean } {
  const [products, setProducts] = useState<Product[]>(cache || PRODUCTS);
  const [ready, setReady] = useState(!!cache);
  useEffect(() => {
    let on = true;
    loadCatalog().then((p) => { if (on) { setProducts(p); setReady(true); } });
    return () => { on = false; };
  }, []);
  return { products, ready };
}
