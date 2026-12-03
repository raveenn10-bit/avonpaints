import React from "react";
import Image from "next/image";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#D8C09D]/70 bg-[#15343D] shadow-sm">
        <Image
          src="/images/avon-logo.webp"
          alt="Avon Paint & Hardware AP Logo"
          fill
          sizes="44px"
          className="object-cover scale-125"
        />
      </div>
      {!compact && (
        <div className="leading-tight">
          <span className="block text-sm sm:text-base font-bold tracking-tight text-white">
            Avon Paint &amp; Hardware
          </span>
          <span className="block text-[11px] font-medium tracking-wider uppercase text-[#D8C09D]">
            Delgoda · Sri Lanka
          </span>
        </div>
      )}
    </div>
  );
}
