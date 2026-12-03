"use client";

import React from "react";
import { Palette, Store, ShieldCheck, MessageCircle } from "lucide-react";
import { CountUp } from "./motion/CountUp";
import { Stagger, StaggerItem } from "./motion/Reveal";
import { BRANDS, PRODUCTS } from "@/data/catalog";

const STATS = [
  { icon: Store, value: BRANDS.length, suffix: "+", label: "Trusted paint brands", labelSi: "විශ්වාසනීය සන්නාම" },
  { icon: Palette, value: 1000, suffix: "+", label: "Colour shades on request", labelSi: "වර්ණ තේරීම්" },
  { icon: ShieldCheck, value: PRODUCTS.length, suffix: "+", label: "Featured product lines", labelSi: "නිෂ්පාදන වර්ග" },
  { icon: MessageCircle, value: 7, suffix: " days", label: "WhatsApp quotes weekly", labelSi: "සතියේ දින 7ම" },
];

export function TrustStats() {
  return (
    <section aria-label="Store highlights" className="relative z-30 mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {STATS.map(({ icon: Icon, value, suffix, label, labelSi }) => (
          <StaggerItem key={label}>
            <div className="group flex h-full items-center gap-3 sm:gap-4 rounded-[20px] border border-[#15343D]/10 bg-white p-4 sm:p-5 shadow-xl shadow-[#15343D]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-[#15343D] text-[#D8C09D] transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#15343D]">
                  <CountUp to={value} suffix={suffix} />
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-[#202529]/70 leading-snug">{label}</p>
                <p className="font-sinhala text-[11px] text-[#A85A43]">{labelSi}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
