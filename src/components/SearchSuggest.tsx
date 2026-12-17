"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/catalog";
import { useLiveProducts } from "@/lib/live-catalog";
import { sizePrice } from "./PriceTag";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Rank products for a query: every word must match; name hits rank above brand/category hits. */
export function suggestProducts(products: Product[], query: string, limit = 6): Product[] {
  const words = norm(query).split(" ").filter(Boolean);
  if (!words.length) return [];
  const scored: { p: Product; s: number }[] = [];
  for (const p of products) {
    const name = norm(p.name);
    const hay = `${name} ${norm(p.brand)} ${norm(p.category)} ${norm(p.subCategory)}`;
    if (!words.every((w) => hay.includes(w))) continue;
    let s = 0;
    for (const w of words) {
      if (name.startsWith(w)) s += 4;
      else if (name.includes(` ${w}`)) s += 3;
      else if (name.includes(w)) s += 2;
      else s += 1;
    }
    scored.push({ p, s });
  }
  return scored.sort((a, b) => b.s - a.s).slice(0, limit).map((x) => x.p);
}

const lkr = (n: number) => `Rs. ${Math.round(n).toLocaleString("en-LK")}`;

function fromPrice(p: Product): number | null {
  let best: number | null = null;
  for (const size of p.sizes) {
    const r = sizePrice(p, size);
    if (r && (best == null || r.sale < best)) best = r.sale;
  }
  return best;
}

export function SearchSuggest({
  query,
  open,
  onPick,
  className = "",
}: {
  query: string;
  open: boolean;
  onPick?: () => void;
  className?: string;
}) {
  const { products } = useLiveProducts();
  const items = useMemo(() => suggestProducts(products, query), [products, query]);
  if (!open || !query.trim()) return null;

  return (
    <div
      className={`absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#0A2463]/10 bg-white shadow-xl ${className}`}
      onMouseDown={(e) => e.preventDefault()}
    >
      {items.length === 0 ? (
        <p className="px-4 py-3 text-sm text-[#0F172A]/55">No products found for “{query.trim()}”</p>
      ) : (
        <ul className="max-h-[60vh] overflow-y-auto py-1">
          {items.map((p) => {
            const price = fromPrice(p);
            return (
              <li key={p.id}>
                <Link
                  href={`/products/${p.slug}`}
                  onClick={onPick}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-[#F4F7FC]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" className="h-11 w-11 flex-none rounded-lg bg-[#F4F7FC] object-contain" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-[#0F172A]">{p.name}</span>
                    <span className="block truncate text-xs text-[#0F172A]/55">
                      {p.brand} · {p.subCategory || p.category}
                    </span>
                    {price != null && <span className="block text-xs font-semibold text-[#0A2463]">from {lkr(price)}</span>}
                  </span>
                  <ArrowUpRight className="h-4 w-4 flex-none text-[#0F172A]/35" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <Link
        href={`/products?q=${encodeURIComponent(query.trim())}`}
        onClick={onPick}
        className="block border-t border-[#0A2463]/10 bg-[#F4F7FC] px-4 py-2.5 text-xs font-semibold text-[#0A2463] hover:bg-[#EAF0FA]"
      >
        See all results for “{query.trim()}”
      </Link>
    </div>
  );
}
