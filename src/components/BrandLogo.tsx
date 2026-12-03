import React from "react";
import Image from "next/image";

/** Full-colour Paintzone.lk logo. Designed for light surfaces. */
export function BrandLogo({ size = "md", priority = false }: { size?: "sm" | "md" | "lg"; priority?: boolean }) {
  const h = size === "sm" ? "h-11" : size === "lg" ? "h-20 sm:h-24" : "h-12 sm:h-14";
  return (
    <span className={`relative block aspect-[1787/699] ${h}`}>
      <Image
        src="/images/paintzone-logo-full.webp"
        alt="Paintzone.lk"
        fill
        priority={priority}
        sizes="(max-width: 640px) 120px, 180px"
        className="object-contain"
      />
    </span>
  );
}
