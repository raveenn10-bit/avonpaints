"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Palette, Sparkles } from "lucide-react";
import { COLOUR_EXPLORER_SWATCHES, type ColorSwatch } from "@/data/catalog";
import { buildWhatsAppUrl } from "@/lib/config";

const FAMILIES: ColorSwatch["family"][] = [
  "Warm Neutrals",
  "Earth Tones",
  "Greens",
  "Blues",
  "Pastels",
  "Modern Greys",
];

export function ColourExplorer() {
  const [selectedFamily, setSelectedFamily] = useState<ColorSwatch["family"]>("Greens");
  const [selectedSwatch, setSelectedSwatch] = useState<ColorSwatch>(
    COLOUR_EXPLORER_SWATCHES.find((s) => s.id === "gr-1") || COLOUR_EXPLORER_SWATCHES[0]
  );

  const familySwatches = COLOUR_EXPLORER_SWATCHES.filter((s) => s.family === selectedFamily);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-[28px] bg-white border border-[#0A2463]/10 p-5 sm:p-8 lg:p-10 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#C4160F]">
              <Palette className="h-4 w-4" /> Interactive Colour Explorer
            </span>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Preview Wall Shades in Real Time
            </h2>
            <p className="mt-1 text-sm text-[#0F172A]/70">
              Select a colour family and swatch below to preview how it transforms a modern Sri Lankan living room wall.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-[#F4F7FC] px-4 py-2.5 border border-[#0A2463]/10">
            <span
              className="h-8 w-8 rounded-full border border-black/15 shadow-inner shrink-0"
              style={{ backgroundColor: selectedSwatch.hex }}
            />
            <div>
              <p className="text-sm font-bold text-[#0F172A]">{selectedSwatch.name}</p>
              <p className="text-xs font-mono text-[#0F172A]/65">
                {selectedSwatch.code} · {selectedSwatch.hex}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Photorealistic Room Preview with Masked Multiply Wall Tint */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-[22px] bg-[#F4F7FC] aspect-[16/9] shadow-md">
            <Image
              src="/images/colour-explorer-room.webp"
              alt="Interactive living room wall colour preview"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
            {/* Exact feature wall mask region matching colour-explorer-room.webp */}
            <div
              className="absolute pointer-events-none transition-colors duration-500"
              style={{
                left: "14.8%",
                top: "10.3%",
                width: "44.8%",
                height: "70.3%",
                backgroundColor: selectedSwatch.hex,
                mixBlendMode: "multiply",
                opacity: 0.88,
              }}
            />
          </div>

          {/* Swatch Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/60 mb-2.5">
                Colour Families
              </p>
              <div className="flex flex-wrap gap-2">
                {FAMILIES.map((fam) => (
                  <button
                    key={fam}
                    type="button"
                    onClick={() => {
                      setSelectedFamily(fam);
                      const first = COLOUR_EXPLORER_SWATCHES.find((s) => s.family === fam);
                      if (first) setSelectedSwatch(first);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      selectedFamily === fam
                        ? "bg-[#0A2463] text-white"
                        : "bg-[#F4F7FC] text-[#0F172A] hover:bg-[#FFC20E]/30"
                    }`}
                  >
                    {fam}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/60 mb-2.5">
                {selectedFamily} Swatches
              </p>
              <div className="grid grid-cols-2 gap-3">
                {familySwatches.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setSelectedSwatch(swatch)}
                    className={`flex items-center gap-3 rounded-2xl p-2.5 border text-left transition-all ${
                      selectedSwatch.id === swatch.id
                        ? "border-[#0A2463] bg-[#F4F7FC] shadow-sm"
                        : "border-[#0A2463]/10 hover:border-[#0A2463]/40"
                    }`}
                  >
                    <span
                      className="h-9 w-9 rounded-xl border border-black/10 shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#0F172A] truncate">{swatch.name}</p>
                      <p className="text-[11px] font-mono text-[#0F172A]/60">{swatch.hex}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                href="/colours#colour-studio"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#0A2463] bg-white py-3 text-sm font-semibold text-[#0A2463] transition-colors hover:bg-[#FFC20E]/25"
              >
                <Sparkles className="h-4 w-4 text-[#C4160F]" />
                <span>Create Your Own Colour</span>
              </Link>
              <Link
                href="/colours#colour-cards"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F4F7FC] py-3 text-sm font-semibold text-[#0A2463] ring-1 ring-[#0A2463]/15 transition-colors hover:bg-[#FFC20E]/25"
              >
                <Palette className="h-4 w-4 text-[#C4160F]" />
                <span>Browse 650+ Dulux, Multilac, Nippon &amp; WAPP Colours</span>
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Hello Paintzone.lk, I would like to inquire about mixing/ordering the colour "${selectedSwatch.name}" (${selectedSwatch.code} / ${selectedSwatch.hex}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0A2463] py-3 text-sm font-semibold text-white hover:bg-[#061846] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#FFC20E]" />
                <span>Inquire About {selectedSwatch.name} on WhatsApp</span>
              </a>
              <p className="text-[11px] text-[#0F172A]/60 leading-relaxed">
                Note: Screen colours are illustrative only and may differ from actual paint finishes under room lighting. Visit our Delgoda store to inspect physical shade cards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
