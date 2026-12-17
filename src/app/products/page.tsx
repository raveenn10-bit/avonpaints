"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { BRANDS, CATEGORIES, type Product } from "@/data/catalog";
import { useLiveProducts } from "@/lib/live-catalog";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SearchSuggest } from "@/components/SearchSuggest";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "all";
  const initialBrand = searchParams.get("brand") || "all";
  const initialQ = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQ);
  const { products } = useLiveProducts();
  const [category, setCategory] = useState(initialCat);
  const [brand, setBrand] = useState(initialBrand);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [suggestOpen, setSuggestOpen] = useState(false);

  // Keep filters in sync when the URL changes (e.g. from the navbar dropdown).
  useEffect(() => {
    setCategory(initialCat);
    setBrand(initialBrand);
    setQuery(initialQ);
  }, [initialCat, initialBrand, initialQ]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = category === "all" || p.categorySlug === category;
      const matchBrand = brand === "all" || p.brand.toLowerCase() === brand.toLowerCase();
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q);
      return matchCat && matchBrand && matchQ;
    });
  }, [products, query, category, brand]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="eyebrow">
            Product Catalogue
          </span>
          <h1 className="font-display mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">All Products</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0F172A]/45" />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSuggestOpen(true); }}
              onFocus={() => setSuggestOpen(true)}
              onBlur={() => setSuggestOpen(false)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === "Escape") { setSuggestOpen(false); (e.target as HTMLInputElement).blur(); } }}
              autoComplete="off"
              placeholder="Search paints, tools..."
              className="w-full rounded-full border border-[#0A2463]/15 bg-white pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2463]"
            />
            <SearchSuggest query={query} open={suggestOpen} onPick={() => setSuggestOpen(false)} className="sm:left-auto sm:w-[26rem]" />
          </div>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-full bg-[#0A2463] px-4 py-2.5 text-xs font-semibold text-white"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#FFC20E]" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <aside className="hidden lg:block lg:col-span-3 space-y-6">
          <div className="rounded-[20px] bg-white p-5 border border-[#0A2463]/10">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#0A2463] mb-3">
              Categories
            </h2>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => setCategory("all")}
                className={`block w-full text-left rounded-xl px-3 py-2 text-sm font-medium ${
                  category === "all" ? "bg-[#0A2463] text-white" : "hover:bg-[#F4F7FC]"
                }`}
              >
                All Categories
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setCategory(c.slug)}
                  className={`block w-full text-left rounded-xl px-3 py-2 text-sm font-medium ${
                    category === c.slug ? "bg-[#0A2463] text-white" : "hover:bg-[#F4F7FC]"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] bg-white p-5 border border-[#0A2463]/10">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#0A2463] mb-3">
              Brands
            </h2>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => setBrand("all")}
                className={`block w-full text-left rounded-xl px-3 py-2 text-sm font-medium ${
                  brand === "all" ? "bg-[#0A2463] text-white" : "hover:bg-[#F4F7FC]"
                }`}
              >
                All Brands
              </button>
              {BRANDS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBrand(b.name)}
                  className={`block w-full text-left rounded-xl px-3 py-2 text-sm font-medium ${
                    brand.toLowerCase() === b.name.toLowerCase()
                      ? "bg-[#0A2463] text-white"
                      : "hover:bg-[#F4F7FC]"
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-[24px] bg-white p-12 text-center border border-[#0A2463]/10">
              <p className="text-lg font-bold text-[#0F172A]">No matching products found</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                  setBrand("all");
                }}
                className="mt-4 rounded-full bg-[#0A2463] px-5 py-2 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-6 md:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="relative z-10 w-80 max-w-[85vw] bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold">Filter Products</h2>
              <button type="button" onClick={() => setMobileFiltersOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs font-bold uppercase text-[#0A2463] mb-2">Category</p>
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                type="button"
                onClick={() => setCategory("all")}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  category === "all" ? "bg-[#0A2463] text-white" : "bg-[#F4F7FC]"
                }`}
              >
                All
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setCategory(c.slug)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                    category === c.slug ? "bg-[#0A2463] text-white" : "bg-[#F4F7FC]"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <p className="text-xs font-bold uppercase text-[#0A2463] mb-2">Brand</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setBrand("all")}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  brand === "all" ? "bg-[#0A2463] text-white" : "bg-[#F4F7FC]"
                }`}
              >
                All
              </button>
              {BRANDS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBrand(b.name)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                    brand.toLowerCase() === b.name.toLowerCase()
                      ? "bg-[#0A2463] text-white"
                      : "bg-[#F4F7FC]"
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading products...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
