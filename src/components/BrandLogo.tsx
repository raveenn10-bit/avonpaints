import React from "react";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        role="img"
        aria-label="Paintzone.lk house and paint brush emblem"
        className="h-11 w-11 shrink-0 rounded-xl border border-[#D8C09D]/45 bg-[#0D141E] bg-[url('/images/paintzone-official-logo.jpeg')] bg-[length:455%] bg-[position:67%_25%] bg-no-repeat shadow-md shadow-black/20"
      >
        <span className="sr-only">Paintzone.lk</span>
      </div>
      {!compact && (
        <div className="leading-tight">
          <span className="font-display block text-[17px] sm:text-lg font-semibold tracking-[-0.035em] text-[#E8D2A2]">
            Paintzone<span className="text-white/90">.lk</span>
          </span>
          <span className="block text-[8px] font-semibold tracking-[0.19em] uppercase text-[#C7A56A]">
            The Art of Luxury Spaces
          </span>
        </div>
      )}
    </div>
  );
}
