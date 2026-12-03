import React from "react";
import Image from "next/image";
import { BRANDS } from "@/data/catalog";

export function BrandMarquee() {
  const loop = [...BRANDS, ...BRANDS];
  return (
    <div className="marquee-wrap relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="animate-marquee flex w-max items-center gap-4">
        {loop.map((b, i) => (
          <div
            key={`${b.id}-${i}`}
            aria-hidden={i >= BRANDS.length}
            className="flex items-center gap-3 rounded-full border border-[#0A2463]/10 bg-white px-5 py-2.5 shadow-sm"
          >
            <span className="relative flex h-8 w-14 items-center justify-center">
              {b.logo ? (
                <Image src={b.logo} alt={i < BRANDS.length ? b.name : ""} fill sizes="56px" className="object-contain" />
              ) : (
                <span
                  className="flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-[10px] font-black text-white"
                  style={{ backgroundColor: b.accent }}
                >
                  {b.name.split(/\s+/).map((word) => word[0]).join("").slice(0, 3)}
                </span>
              )}
            </span>
            <span className="whitespace-nowrap text-sm font-semibold text-[#0F172A]">{b.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
