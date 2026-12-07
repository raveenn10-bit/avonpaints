"use client";

import { isWhite, sizesFor } from "@/lib/pack-sizes";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ShoppingBag, MessageCircle } from "lucide-react";
import type { Product } from "@/data/catalog";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppUrl } from "@/lib/config";

export function QuickViewModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product?.sizes[0] ?? "");
  const [color, setColor] = useState(product?.colors[0] ?? { name: "Default", hex: "#FFFFFF" });
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const qvSizes = sizesFor(product, isWhite(color.name) ? "white" : "colours");
  const activeSize = qvSizes.includes(size) ? size : qvSizes[0];
  const activeColor = product.colors.some((c) => c.name === color.name)
    ? color
    : product.colors[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 grid w-full max-w-2xl overflow-hidden rounded-[24px] bg-white shadow-2xl sm:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-[#0F172A] shadow hover:bg-[#0A2463] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-square bg-[#F4F7FC]">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0A2463]">
              {product.brand} · {product.category}
            </span>
            <h3 className="mt-1 text-xl font-bold text-[#0F172A]">{product.name}</h3>
            <p className="mt-2 text-sm text-[#0F172A]/75 leading-relaxed">{product.shortDesc}</p>

            <div className="mt-4">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60">
                Select Size
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {qvSizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold border ${
                      activeSize === s
                        ? "bg-[#0A2463] text-white border-[#0A2463]"
                        : "bg-[#F4F7FC] border-[#0A2463]/15"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60">
                Colour: {activeColor.name}
              </label>
              <div className="mt-2 flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`h-7 w-7 rounded-full border ${
                      activeColor.name === c.name ? "ring-2 ring-[#0A2463] ring-offset-2" : ""
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-xl border border-[#0A2463]/20">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-sm font-bold"
                >
                  -
                </button>
                <span className="px-2 text-sm font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 py-2 text-sm font-bold"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  addItem({
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    brand: product.brand,
                    image: product.image,
                    size: activeSize,
                    colorName: activeColor.name,
                    colorHex: activeColor.hex,
                    quantity: qty,
                  });
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A2463] py-2.5 text-sm font-semibold text-white hover:bg-[#061846]"
              >
                <ShoppingBag className="h-4 w-4 text-[#FFC20E]" />
                <span>Add to Cart</span>
              </button>
            </div>
            <div className="flex gap-2">
              <a
                href={buildWhatsAppUrl(
                  `Hello Paintzone.lk, please quote ${qty}x ${product.brand} ${product.name} (${activeSize}, ${activeColor.name}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4F7FC] border border-[#0A2463]/20 py-2 text-xs font-semibold text-[#0A2463]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Inquiry</span>
              </a>
              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold text-[#0A2463] hover:underline"
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
