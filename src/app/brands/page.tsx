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
            <div className="relative flex h-20 w-36 items-center overflow-hidden rounded-xl bg-white">
              {b.logo ? (
                <Image src={b.logo} alt={b.name} fill sizes="144px" className="object-contain object-left" />
              ) : (
                <span
                  className="flex h-14 min-w-14 items-center justify-center rounded-2xl px-3 text-xl font-black text-white shadow-sm"
                  style={{ backgroundColor: b.accent }}
                >
                  {b.name.split(/\s+/).map((word) => word[0]).join("").slice(0, 3)}
                </span>
              )}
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
