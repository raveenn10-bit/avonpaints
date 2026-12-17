"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PriceTag } from "@/components/PriceTag";
import { ColourCardPicker } from "@/components/ColourCardPicker";
import { cardBrand, hasColourOption, hasWhiteOption, isWhite, sizesFor, type PaintMode } from "@/lib/pack-sizes";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingBag, MessageCircle } from "lucide-react";
import { type Product } from "@/data/catalog";
import { useLiveProducts } from "@/lib/live-catalog";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppUrl } from "@/lib/config";

export default function ProductClient({ slug }: { slug: string }) {
  const { products, ready } = useLiveProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    if (!ready) return <div className="mx-auto max-w-6xl px-4 py-24 text-center text-sm text-[#0F172A]/60">Loading product…</div>;
    notFound();
  }
  return <ProductDetail key={product.slug} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {

  const { addItem } = useCart();
  const brandCard = cardBrand(product);
  const canWhite = hasWhiteOption(product);
  const canColours = hasColourOption(product);
  const [mode, setMode] = useState<PaintMode>(canWhite ? "white" : "colours");
  const sizes = sizesFor(product, mode);
  const [sizeRaw, setSize] = useState(product.sizes[0]);
  const size = sizes.includes(sizeRaw) ? sizeRaw : sizes[0];
  const whiteSwatch = { name: "Brilliant White", hex: "#FFFFFF" };
  const otherColours = product.colors.filter((c) => !isWhite(c.name));
  const [pickedRaw, setPicked] = useState<{ name: string; hex: string } | null>(null);
  const [cardId, setCardId] = useState<string | undefined>();
  const [pickerOpen, setPickerOpen] = useState(false);
  const color =
    mode === "white"
      ? product.colors.find((c) => isWhite(c.name)) ?? whiteSwatch
      : pickedRaw ?? (brandCard ? { name: "Colour to be selected", hex: "#E5E7EB" } : otherColours[0] ?? product.colors[0]);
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
                <p className="mt-1 text-xs text-[#0F172A]/55">Price for {size} · {isWhite(color?.name) || !product.prices[size]?.colours ? "Brilliant White" : "Colours"}. Prices in LKR, subject to change.</p>
              )}
            </div>
            <p className="mt-4 text-base text-[#0F172A]/75 leading-relaxed">{product.shortDesc}</p>

            {canWhite && canColours && (
              <div className="mt-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0F172A]/60">Choose</p>
                <div className="inline-flex rounded-full bg-[#F4F7FC] p-1 ring-1 ring-[#0A2463]/10" role="radiogroup" aria-label="Paint type">
                  {(["white", "colours"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      role="radio"
                      aria-checked={mode === m}
                      onClick={() => {
                        setMode(m);
                        if (m === "colours" && brandCard && !pickedRaw) setPickerOpen(true);
                      }}
                      className={`flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${mode === m ? "bg-[#0A2463] text-white shadow" : "text-[#0A2463]"}`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-black/15"
                        style={{ background: m === "white" ? "#FFFFFF" : "conic-gradient(#E1251B,#FF8A00,#FFC20E,#22A447,#0A7CFF,#8E2DE2,#E1251B)" }}
                      />
                      {m === "white" ? "Brilliant White" : "Colours"}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/60 mb-2">
                {mode === "white" ? "Brilliant White sizes" : "Colour sizes"}
              </p>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`min-h-[44px] min-w-[56px] rounded-xl px-4 py-2 text-sm font-semibold border ${
                      size === s ? "bg-[#0A2463] text-white border-[#0A2463]" : "bg-[#F4F7FC] border-[#0A2463]/15"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {mode === "colours" && product.sizes.includes("20L") && !sizes.includes("20L") && (
                <p className="mt-2 text-xs text-[#0F172A]/55">20L is available in Brilliant White only.</p>
              )}
            </div>

            {mode === "colours" && (
              <div className="mt-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0F172A]/60">Colour</p>
                {brandCard ? (
                  <button
                    type="button"
                    onClick={() => setPickerOpen(true)}
                    className="flex w-full items-center gap-3 rounded-2xl border-2 border-dashed border-[#0A2463]/20 p-3 text-left transition-colors hover:border-[#0A2463]/50 hover:bg-[#F4F7FC]"
                  >
                    <span className="h-12 w-12 shrink-0 rounded-xl border border-black/10" style={{ background: pickedRaw ? pickedRaw.hex : "conic-gradient(#E1251B,#FF8A00,#FFC20E,#22A447,#0A7CFF,#8E2DE2,#E1251B)" }} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-[#0A2463]">{pickedRaw ? pickedRaw.name : `Choose from the ${brandCard} colour card`}</span>
                      <span className="block text-xs text-[#0F172A]/55">{pickedRaw ? "Tap to change colour" : `${brandCard === "Dulux" ? "230+" : "215"} shades`}</span>
                    </span>
                    <span className="rounded-full bg-[#FFC20E] px-3 py-1.5 text-xs font-bold text-[#0A2463]">{pickedRaw ? "Change" : "Open card"}</span>
                  </button>
                ) : (
                  <div className="flex gap-2.5">
                    {otherColours.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        aria-label={c.name}
                        onClick={() => setPicked(c)}
                        className={`h-10 w-10 rounded-full border ${color.name === c.name ? "ring-2 ring-[#0A2463] ring-offset-2" : ""}`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {brandCard && (
            <ColourCardPicker
              brand={brandCard}
              open={pickerOpen}
              onClose={() => setPickerOpen(false)}
              selectedId={cardId}
              onPick={(c) => {
                setPicked({ name: `${c.name}${c.code ? ` (${c.code})` : ""}`, hex: c.hex });
                setCardId(c.id);
                setPickerOpen(false);
              }}
            />
          )}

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
                onClick={() => {
                  if (mode === "colours" && brandCard && !pickedRaw) {
                    setPickerOpen(true);
                    return;
                  }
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
                  });
                }}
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
                  ["Good to know", product.specs.note],
                ] as const)
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k} className={k === "Good to know" ? "sm:col-span-2" : undefined}>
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
