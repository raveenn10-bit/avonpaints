"use client";

import React, { use, useState } from "react";
import Image from "next/image";
import { PriceTag } from "@/components/PriceTag";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingBag, MessageCircle } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppUrl } from "@/lib/config";

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2463] hover:underline mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to All Products</span>
      </Link>

      <div className="grid gap-10 lg:grid-cols-12 rounded-[28px] bg-white p-6 sm:p-10 border border-[#0A2463]/10 shadow-sm">
        <div className="lg:col-span-6 relative aspect-square overflow-hidden rounded-[22px] bg-[#F4F7FC]">
          <Image src={product.image} alt={product.name} fill className="object-contain" priority sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <span className="inline-block rounded-full bg-[#F4F7FC] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0A2463]">
              {product.brand} · {product.category}
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-[#0F172A]">{product.name}</h1>
            <div className="mt-3">
              <PriceTag product={product} size={size} colourName={color?.name} large />
              {product.prices && (
                <p className="mt-1 text-xs text-[#0F172A]/55">Price for {size} · {/white/i.test(color?.name ?? "") || !product.prices[size]?.colours ? "Brilliant White" : "Colours"}. Prices in LKR, subject to change.</p>
              )}
            </div>
            <p className="mt-4 text-base text-[#0F172A]/75 leading-relaxed">{product.shortDesc}</p>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/60 mb-2">
                Available Sizes
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold border ${
                      size === s
                        ? "bg-[#0A2463] text-white border-[#0A2463]"
                        : "bg-[#F4F7FC] border-[#0A2463]/15"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/60 mb-2">
                Colour: {color.name}
              </p>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`h-9 w-9 rounded-full border ${
                      color.name === c.name ? "ring-2 ring-[#0A2463] ring-offset-2" : ""
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-xl border border-[#0A2463]/20 bg-[#F4F7FC]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-2.5 font-bold"
                >
                  -
                </button>
                <span className="px-3 font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-4 py-2.5 font-bold"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  addItem({
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    brand: product.brand,
                    image: product.image,
                    size,
                    colorName: color.name,
                    colorHex: color.hex,
                    quantity: qty,
                  })
                }
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0A2463] py-3.5 text-sm font-semibold text-white hover:bg-[#061846]"
              >
                <ShoppingBag className="h-4 w-4 text-[#FFC20E]" />
                <span>Add to Inquiry Cart</span>
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Hello Paintzone.lk, I want to inquire about ${qty}x ${product.brand} ${product.name} (${size}, ${color.name}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#0A2463]/20 bg-[#F4F7FC] py-3 text-sm font-semibold text-[#0A2463]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Inquire Directly on WhatsApp</span>
            </a>
            {product.specs && (
              <dl className="grid gap-3 rounded-2xl bg-[#F4F7FC] p-4 text-sm sm:grid-cols-2">
                {([
                  ["Recommended surfaces", product.specs.surfaces],
                  ["Coverage", product.specs.coverage],
                  ["Ratio of dilution", product.specs.dilution],
                  ["Recoat drying time", product.specs.recoat],
                  ["Number of coats", product.specs.coats],
                  ["Available colours", product.specs.colours],
                ] as const)
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#0F172A]/55">{k}</dt>
                      <dd className="mt-0.5 text-[#0F172A]">{v}</dd>
                    </div>
                  ))}
                <p className="text-[11px] text-[#0F172A]/50 sm:col-span-2">Source: manufacturer catalogue. Pack sizes: {product.sizes.join(" / ")}.</p>
              </dl>
            )}
            <p className="text-xs text-[#0F172A]/55">{product.demoNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
