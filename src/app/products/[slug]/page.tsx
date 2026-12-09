import type { Metadata } from "next";
import ProductClient from "./ProductClient";
import { JsonLd } from "@/components/JsonLd";
import { PRODUCTS, abs, crumbs, offerRows, productSchema } from "@/lib/site";

export const dynamicParams = true;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) return { title: "Product", robots: { index: false } };
  const o = offerRows(p);
  const from = o.length ? ` from Rs. ${Math.min(...o.map((x) => x.price)).toLocaleString("en-LK")}` : "";
  const title = `${p.name} Price in Sri Lanka${from ? "" : ""} | ${p.category}`;
  const description = `${p.name}${from}. ${p.shortDesc} Sizes: ${p.sizes.join(", ")}. Buy at Paintzone.lk, Delgoda: order on WhatsApp 077 958 8885.`.slice(0, 300);
  return {
    title,
    description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `${p.name}${from}`, description, url: `/products/${p.slug}`, images: [{ url: abs(p.image), alt: p.name }], type: "website" },
    twitter: { card: "summary_large_image", title: `${p.name}${from}`, description, images: [abs(p.image)] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  return (
    <>
      {p && <JsonLd data={[productSchema(p), crumbs([["Home", "/"], ["Products", "/products"], [p.category, `/products?category=${p.categorySlug}`], [p.name, `/products/${p.slug}`]])]} />}
      <ProductClient slug={slug} />
    </>
  );
}
