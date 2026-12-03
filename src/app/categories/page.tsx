import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "@/data/catalog";

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#202529] mb-2">Product Categories</h1>
      <p className="text-sm text-[#202529]/70 mb-8">
        Browse paints, surface preparation, waterproofing, tools, and hardware by department.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/products?category=${cat.slug}`}
            className="group overflow-hidden rounded-[22px] bg-white border border-[#15343D]/10 shadow-sm hover:shadow-lg transition-all"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <p className="font-sinhala text-xs font-semibold text-[#A85A43]">{cat.nameSi}</p>
              <h2 className="text-lg font-bold text-[#202529] mt-0.5">{cat.name}</h2>
              <p className="text-sm text-[#202529]/70 mt-1">{cat.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
