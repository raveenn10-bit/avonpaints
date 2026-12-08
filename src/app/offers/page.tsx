"use client";

import React, { useState } from "react";
import { type Product } from "@/data/catalog";
import { useLiveProducts } from "@/lib/live-catalog";
import { ProductCard } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";

export default function OffersPage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const { products } = useLiveProducts();
  const offers = products.filter((p) => p.isOffer);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[24px] bg-[#0A2463] p-8 sm:p-10 text-white mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFC20E]">
          In-Store &amp; WhatsApp Inquiries
        </span>
        <h1 className="font-sinhala mt-2 text-2xl sm:text-4xl font-bold">
          විශේෂ දීමනා සහ නවතම නිෂ්පාදන
        </h1>
        <p className="font-sinhala mt-2 text-sm sm:text-base text-white/80 max-w-2xl">
          විශේෂ දීමනා සහ නවතම නිෂ්පාදන ගැන අදම විමසන්න. Current bundle availability and seasonal pricing are confirmed directly at our Delgoda store or via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {offers.map((p) => (
          <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
        ))}
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
