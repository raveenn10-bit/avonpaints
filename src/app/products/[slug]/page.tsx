"use client";

import React, { use, useState } from "react";
import Image from "next/image";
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
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#15343D] hover:underline mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to All Products</span>
      </Link>

      <div className="grid gap-10 lg:grid-cols-12 rounded-[28px] bg-white p-6 sm:p-10 border border-[#15343D]/10 shadow-sm">
        <div className="lg:col-span-6 relative aspect-square overflow-hidden rounded-[22px] bg-[#FAF8F4]">
          <Image src={product.image} alt={product.name} fill className="object-cover" priority />
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <span className="inline-block rounded-full bg-[#FAF8F4] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#15343D]">
              {product.brand} · {product.category}
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-[#202529]">{product.name}</h1>
            <p className="mt-2 text-sm font-semibold text-[#A85A43]">{product.priceLabel}</p>
            <p className="mt-4 text-base text-[#202529]/75 leading-relaxed">{product.shortDesc}</p>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#202529]/60 mb-2">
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
                        ? "bg-[#15343D] text-white border-[#15343D]"
                        : "bg-[#FAF8F4] border-[#15343D]/15"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#202529]/60 mb-2">
                Colour: {color.name}
              </p>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`h-9 w-9 rounded-full border ${
                      color.name === c.name ? "ring-2 ring-[#15343D] ring-offset-2" : ""
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-xl border border-[#15343D]/20 bg-[#FAF8F4]">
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
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#15343D] py-3.5 text-sm font-semibold text-white hover:bg-[#0E252C]"
              >
                <ShoppingBag className="h-4 w-4 text-[#D8C09D]" />
                <span>Add to Inquiry Cart</span>
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Hello Avon Paint & Hardware, I want to inquire about ${qty}x ${product.brand} ${product.name} (${size}, ${color.name}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#15343D]/20 bg-[#FAF8F4] py-3 text-sm font-semibold text-[#15343D]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Inquire Directly on WhatsApp</span>
            </a>
            <p className="text-xs text-[#202529]/55">{product.demoNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
