import React from "react";
import Image from "next/image";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/lib/config";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="eyebrow">
        About Us
      </span>
      <h1 className="font-sinhala mt-2 text-3xl sm:text-4xl font-bold text-[#202529]">
        ඔබේ නිවසේ වර්ණවත් වෙනසට අපිත් එක්ක එක්වන්න.
      </h1>
      <p className="mt-4 text-base text-[#202529]/75 max-w-3xl leading-relaxed">
        Avon Paint &amp; Hardware at {STORE_CONFIG.address} serves homeowners, painters, and contractors with quality architectural coatings, woodcare finishes, waterproofing, painting accessories, and hardware essentials.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="overflow-hidden rounded-[24px] bg-white border border-[#15343D]/10 shadow-sm">
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/storefront-enhanced.webp"
              alt="Avon Paint & Hardware enhanced storefront concept"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4 text-xs text-[#202529]/70">
            Enhanced Storefront Visual Concept — 338/C, New Kandy Road, Delgoda.
          </div>
        </div>
        <div className="overflow-hidden rounded-[24px] bg-white border border-[#15343D]/10 shadow-sm">
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/showroom-interior.webp"
              alt="Avon Paint & Hardware interior showroom concept"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4 text-xs text-[#202529]/70">
            Interior Showroom Visual Concept — organized paint &amp; wall filler shelves.
          </div>
        </div>
      </div>

      <div className="mt-8">
        <a
          href={buildWhatsAppUrl("Hello Avon Paint & Hardware!")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full bg-[#15343D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0E252C]"
        >
          Message Us on WhatsApp
        </a>
      </div>
    </div>
  );
}
