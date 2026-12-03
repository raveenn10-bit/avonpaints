import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BRANDS } from "@/data/catalog";

export default function BrandsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#202529] mb-2">Brands We Carry</h1>
      <p className="text-sm text-[#202529]/70 mb-8">
        Select a brand to filter available demo products in our catalogue.
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BRANDS.map((b) => (
          <Link
            key={b.id}
            href={`/products?brand=${encodeURIComponent(b.name)}`}
            className="rounded-[22px] bg-white border border-[#15343D]/10 p-6 shadow-sm hover:shadow-md transition-all"
          >
            <div className="relative h-20 w-36 overflow-hidden rounded-xl bg-white">
              <Image src={b.logo} alt={b.name} fill sizes="144px" className="object-contain object-left" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#202529]">{b.name}</h2>
            <p className="mt-1 text-sm text-[#202529]/70">{b.tagline}</p>
            <span className="mt-4 inline-block text-xs font-bold text-[#15343D]">
              Browse {b.name} →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
