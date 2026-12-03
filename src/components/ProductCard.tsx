"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, ShoppingBag, MessageCircle, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/data/catalog";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppUrl } from "@/lib/config";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(t);
  }, [added]);

  const handleAdd = () => {
    setAdded(true);
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      image: product.image,
      size: selectedSize,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      quantity: 1,
    });
  };

  const waUrl = buildWhatsAppUrl(
    `Hello Avon Paint & Hardware, I would like to inquire about:
• ${product.brand} ${product.name}
• Size: ${selectedSize}
• Colour: ${selectedColor.name}`
  );

  return (
    <article className="group flex h-full flex-col justify-between rounded-[20px] bg-white border border-[#15343D]/10 p-3 sm:p-4 shadow-sm hover:shadow-2xl hover:shadow-[#15343D]/10 hover:border-[#D8C09D]/70 transition-all duration-300 hover:-translate-y-1.5">
      <div>
        <div className="relative aspect-square overflow-hidden rounded-[16px] bg-[#FAF8F4]">
          <Link href={`/products/${product.slug}`} className="block h-full w-full">
            <Image
              src={product.image}
              alt={`${product.brand} ${product.name}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </Link>
          <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#15343D] shadow-sm">
            {product.brand}
          </span>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="absolute right-2.5 top-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#15343D] shadow-sm opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#15343D] hover:text-white"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-3">
          <p className="text-[11px] font-medium text-[#5E7366] uppercase tracking-wider">
            {product.subCategory}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="mt-0.5 block text-sm sm:text-base font-bold text-[#202529] hover:text-[#15343D] line-clamp-2"
          >
            {product.name}
          </Link>

          {/* Sizes */}
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {product.sizes.slice(0, 3).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`min-h-[28px] rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition-colors ${
                  selectedSize === sz
                    ? "bg-[#15343D] text-white border-[#15343D]"
                    : "bg-[#FAF8F4] text-[#202529]/80 border-[#15343D]/15 hover:border-[#15343D]"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          {/* Colours */}
          {product.colors.length > 0 && (
            <div className="mt-2.5 flex items-center gap-1.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  aria-label={`Select colour ${c.name}`}
                  onClick={() => setSelectedColor(c)}
                  className={`h-5 w-5 rounded-full border transition-transform ${
                    selectedColor.name === c.name
                      ? "ring-2 ring-[#15343D] ring-offset-1 scale-110"
                      : "border-black/15"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              <span className="ml-1 text-[11px] text-[#202529]/60 truncate">
                {selectedColor.name}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#15343D]/10">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-semibold text-[#A85A43]">{product.priceLabel}</span>
          <span className="text-[10px] text-[#202529]/50">Demo Item</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleAdd}
            aria-live="polite"
            className={`flex-1 inline-flex min-h-[40px] items-center justify-center gap-1.5 overflow-hidden rounded-xl px-3 py-2 text-xs font-semibold text-white transition-colors duration-300 active:scale-95 ${
              added ? "bg-[#2F6B4F]" : "bg-[#15343D] hover:bg-[#0E252C]"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span key="ok" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5" />
                  <span>Added</span>
                </motion.span>
              ) : (
                <motion.span key="add" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="inline-flex items-center gap-1.5">
                  <ShoppingBag className="h-3.5 w-3.5 text-[#D8C09D]" />
                  <span>Add</span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp inquiry for ${product.name}`}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#15343D]/20 bg-[#FAF8F4] px-2.5 py-2 text-[#15343D] hover:bg-[#D8C09D]/30 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
