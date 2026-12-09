import { isWhite } from "@/lib/pack-sizes";
import React from "react";
import type { Product } from "@/data/catalog";

const lkr = (n: number) => `Rs. ${Math.round(n).toLocaleString("en-LK")}`;

/** Price for one pack size: Brilliant White when available, otherwise colours. */
export function sizePrice(product: Product, size: string, colourName?: string) {
  const row = product.prices?.[size];
  if (!row) return null;
  const wantsWhite = !colourName || isWhite(colourName);
  const mrp = (wantsWhite ? row.white ?? row.colours : row.colours ?? row.white) ?? null;
  if (!mrp) return null;
  const useWhite = wantsWhite ? row.white != null : row.colours == null;
  const saleOverride = useWhite ? row.whiteSale : row.coloursSale;
  if (saleOverride != null) {
    return { mrp, sale: saleOverride, discount: mrp > saleOverride ? Math.round((1 - saleOverride / mrp) * 100) : 0 };
  }
  const d = product.discountPct ?? 0;
  return { mrp, sale: mrp * (1 - d / 100), discount: d };
}

export function PriceTag({ product, size, colourName, large = false }: { product: Product; size: string; colourName?: string; large?: boolean }) {
  const p = sizePrice(product, size, colourName);
  if (!p) return <span className={`${large ? "text-base" : "text-xs"} font-semibold text-[#C4160F]`}>Contact for Price</span>;
  return (
    <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className={`${large ? "text-2xl" : "text-sm"} font-extrabold text-[#0A2463]`}>{lkr(p.sale)}</span>
      {p.discount > 0 && (
        <>
          <span className={`${large ? "text-sm" : "text-[11px]"} text-[#0F172A]/50 line-through`}>MRP {lkr(p.mrp)}</span>
          <span className="rounded-full bg-[#E1251B] px-2 py-0.5 text-[10px] font-bold text-white">{p.discount}% OFF</span>
        </>
      )}
    </span>
  );
}
