"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Search, MessageCircle, ShoppingBag, Check, Blend, X, Minus, Plus, Palette } from "lucide-react";
import { DULUX_COLOURS, DULUX_RANGES } from "@/data/dulux-colours";
import { MULTILAC_COLOURS, MULTILAC_RANGES } from "@/data/multilac-colours";
import { NIPPOLAC_COLOURS, NIPPOLAC_RANGES } from "@/data/nippolac-colours";
import { WAPP_COLOURS, WAPP_RANGES } from "@/data/wapp-colours";
import { COLOUR_FAMILIES, type CardColour } from "@/data/colour-card-types";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/lib/config";
import { useCart } from "@/lib/cart-context";
import { Reveal } from "./motion/Reveal";

const PAGE = 48;
const SIZES = ["1L", "4L", "10L"] as const;
export const STUDIO_ADD_EVENT = "paintzone:studio-add";

const CARDS = [
  {
    brand: "Dulux",
    logo: "/images/brand-dulux.webp",
    title: "Dulux Warna colour card",
    colours: DULUX_COLOURS as CardColour[],
    ranges: DULUX_RANGES as { id: string; note: string }[],
    start: "Cool Blue",
  },
  {
    brand: "Multilac",
    logo: "/images/brand-multilac.webp",
    title: "Multilac Trending Colours card",
    colours: MULTILAC_COLOURS,
    ranges: MULTILAC_RANGES,
    start: "Neelam",
  },
  {
    brand: "Nippon Paint",
    logo: "/images/brand-nippon.webp",
    title: "Nippon Paint Nippolac colour card",
    colours: NIPPOLAC_COLOURS,
    ranges: NIPPOLAC_RANGES,
    start: "Sea Blue",
  },
  {
    brand: "WAPP",
    logo: "/images/brand-wapp.webp",
    title: "WAPP waterproofing colour card",
    colours: WAPP_COLOURS,
    ranges: WAPP_RANGES,
    start: "Banana Green",
  },
] as const;

type Brand = (typeof CARDS)[number]["brand"];
const TOTAL = CARDS.reduce((a, c) => a + c.colours.length, 0);

function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140;
}

export function BrandColourCards() {
  const { addItem, openDrawer } = useCart();
  const [brand, setBrand] = useState<Brand>("Dulux");
  const card = CARDS.find((c) => c.brand === brand) ?? CARDS[0];
  const [range, setRange] = useState<string>("All");
  const [family, setFamily] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [selected, setSelected] = useState<CardColour>(
    DULUX_COLOURS.find((c) => c.name === "Cool Blue") ?? DULUX_COLOURS[0]
  );
  const [selectedBrand, setSelectedBrand] = useState<Brand>("Dulux");

  const switchBrand = (b: Brand) => {
    if (b === brand) return;
    const next = CARDS.find((c) => c.brand === b) ?? CARDS[0];
    setBrand(b);
    setRange("All");
    setFamily("All");
    setQuery("");
    setLimit(PAGE);
    setSelected(next.colours.find((c) => c.name === next.start) ?? next.colours[0]);
    setSelectedBrand(b);
  };
  const [size, setSize] = useState<(typeof SIZES)[number]>("4L");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return card.colours.filter(
      (c) =>
        (range === "All" || c.range === range) &&
        (family === "All" || c.family === family) &&
        (!q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.hex.toLowerCase().includes(q))
    );
  }, [card, range, family, query]);

  const familiesInView = useMemo(() => {
    const inRange = card.colours.filter((c) => range === "All" || c.range === range);
    return COLOUR_FAMILIES.filter((f) => inRange.some((c) => c.family === f));
  }, [card, range]);

  const shown = filtered.slice(0, limit);
  const selectedCard = CARDS.find((c) => c.brand === selectedBrand) ?? CARDS[0];
  const rangeNote = selectedCard.ranges.find((r) => r.id === selected.range)?.note ?? selected.range;

  const pick = (c: CardColour) => {
    setSelected(c);
    setSelectedBrand(brand);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const message = [
    `Hello ${STORE_CONFIG.name} (Delgoda),`,
    `I would like to ORDER this ${selectedBrand} colour:`,
    "",
    `🎨 ${selected.name}${selected.code ? ` (${selected.code})` : ""}`,
    `• Range: ${selectedBrand} ${selected.range}`,
    `• Screen reference: ${selected.hex}`,
    `• Size: ${size}  |  Quantity: ${qty}`,
    "",
    "Please confirm price and availability. Thank you!",
  ].join("\n");

  const addToCart = () => {
    addItem({
      productId: `${selectedBrand.toLowerCase()}-${selected.id}`,
      slug: "custom-colour",
      name: `${selectedBrand} ${selected.range} — ${selected.name}`,
      brand: selectedBrand,
      image: "/images/colour-explorer-room.webp",
      size,
      colorName: `${selected.name}${selected.code ? ` ${selected.code}` : ""} · ${selected.hex}`,
      colorHex: selected.hex,
      quantity: qty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
    openDrawer();
  };

  const sendToStudio = () => {
    window.dispatchEvent(
      new CustomEvent(STUDIO_ADD_EVENT, {
        detail: {
          id: `${selectedBrand.toLowerCase()}-${selected.id}`,
          name: `${selected.name} (${selectedBrand})`,
          family: selectedBrand,
          hex: selected.hex,
          code: selected.code || selectedBrand.toUpperCase(),
        },
      })
    );
    document.getElementById("colour-studio")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const chip = (on: boolean) =>
    `relative min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
      on ? "text-white" : "bg-[#F4F7FC] text-[#0F172A] hover:bg-[#FFC20E]/30"
    }`;

  return (
    <section id="colour-cards" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 scroll-mt-24">
      <Reveal className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">
            <Palette className="h-3.5 w-3.5" /> Official colour cards
          </span>
          <h2 className="section-title mt-2">
            <span className="paint-underline">{TOTAL}+ brand shades</span>, ready to order
          </h2>
          <p className="font-sinhala mt-2 max-w-2xl text-sm sm:text-base text-[#0F172A]/70">
            Dulux, Multilac, Nippon Paint සහ WAPP වර්ණ පත්‍රවල සියලුම වර්ණ මෙතනින් බලලා, ඔබේ බිත්තියට කොහොමද පේන්නේ කියලා බලලා, WhatsApp හරහා ඇණවුම් කරන්න.
          </p>
        </div>
        <div className="inline-flex self-start rounded-full bg-white p-1.5 shadow-md ring-1 ring-[#0A2463]/10 sm:self-auto" role="tablist" aria-label="Colour card brand">
          {CARDS.map((c) => {
            const on = brand === c.brand;
            return (
              <button
                key={c.brand}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => switchBrand(c.brand)}
                className={`relative flex min-h-[52px] items-center rounded-full pl-2 pr-5 text-sm font-bold transition-colors ${on ? "text-white" : "text-[#0A2463] hover:bg-[#F4F7FC]"}`}
              >
                {on && (
                  <motion.span layoutId="brand-card-pill" className="absolute inset-0 rounded-full bg-[#0A2463]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
                <span className="relative mr-2.5 flex h-9 w-12 items-center justify-center rounded-full bg-white p-1 ring-1 ring-black/5">
                  <span className="relative h-full w-full">
                    <Image src={c.logo} alt="" fill sizes="48px" className="object-contain" />
                  </span>
                </span>
                <span className="relative">
                  {c.brand} <span className={`text-xs font-semibold ${on ? "text-[#FFC20E]" : "text-[#0F172A]/50"}`}>{c.colours.length}</span>
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* ---------- Preview panel ---------- */}
        <div ref={previewRef} className="min-w-0 scroll-mt-24 lg:col-span-5 lg:sticky lg:top-24 self-start">
          <div className="overflow-hidden rounded-[24px] border border-[#0A2463]/10 bg-white shadow-sm">
            <div className="relative aspect-[16/11] bg-[#F4F7FC]">
              <Image
                src="/images/colour-explorer-room.webp"
                alt={`Room preview painted in ${selectedBrand} ${selected.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute transition-colors duration-500"
                style={{
                  left: "14.8%",
                  top: "10.3%",
                  width: "44.8%",
                  height: "70.3%",
                  backgroundColor: selected.hex,
                  mixBlendMode: "multiply",
                  opacity: 0.9,
                }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-4 p-5"
              >
                <span
                  className="h-16 w-16 shrink-0 rounded-2xl border border-black/10 shadow-inner"
                  style={{ backgroundColor: selected.hex }}
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#C4160F]">
                    {selectedBrand} · {selected.range}
                  </p>
                  <h3 className="font-display truncate text-2xl font-bold text-[#0F172A]">{selected.name}</h3>
                  <p className="font-mono text-xs text-[#0F172A]/60">
                    {selected.code ? `${selected.code} · ` : ""}
                    {selected.hex}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="-mt-2 px-5 text-xs text-[#0F172A]/60">{rangeNote}</p>

            <div className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Tin size">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={size === s}
                      onClick={() => setSize(s)}
                      className={`min-h-[40px] min-w-[48px] rounded-full px-3 text-xs font-semibold transition-colors ${
                        size === s ? "bg-[#0A2463] text-white" : "bg-[#F4F7FC] text-[#0F172A] hover:bg-[#FFC20E]/30"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <div className="inline-flex items-center gap-1 rounded-full bg-[#F4F7FC] p-1">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm hover:bg-[#FFC20E]/40">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold tabular-nums">{qty}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))} className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm hover:bg-[#FFC20E]/40">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition-all hover:-translate-y-0.5 hover:bg-[#1EBE5A]"
              >
                <MessageCircle className="h-5 w-5" /> Order {selected.name} on WhatsApp
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={addToCart}
                  className={`flex min-h-[46px] items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-white transition-colors ${
                    added ? "bg-[#2F6B4F]" : "bg-[#0A2463] hover:bg-[#061846]"
                  }`}
                >
                  {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4 text-[#FFC20E]" />}
                  {added ? "Added" : "Add to cart"}
                </button>
                <button
                  type="button"
                  onClick={sendToStudio}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border-2 border-[#0A2463] px-4 text-sm font-semibold text-[#0A2463] transition-colors hover:bg-[#FFC20E]/25"
                >
                  <Blend className="h-4 w-4" /> Mix in Studio
                </button>
              </div>
              <p className="text-[11px] leading-relaxed text-[#0F172A]/55">
                Colours shown are screen approximations of the printed {selectedBrand} card. Final shade is confirmed at our tinting machine.
              </p>
            </div>
          </div>
        </div>

        {/* ---------- Browser ---------- */}
        <div className="min-w-0 lg:col-span-7">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]/45" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE);
              }}
              placeholder={brand === "Dulux" ? "Search name or code, e.g. Magnolia, 30YY…" : brand === "Nippon Paint" ? "Search name, e.g. Sea Blue, Magnolia…" : brand === "WAPP" ? "Search name, e.g. Banana Green, Tile Red…" : "Search name or code, e.g. Neelam, MWGC-346…"}
              aria-label={`Search ${brand} colours`}
              className="w-full rounded-full border border-[#0A2463]/15 bg-white py-3 pl-11 pr-11 text-sm outline-none transition-shadow focus:border-[#0A2463] focus:ring-2 focus:ring-[#FFC20E]"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full hover:bg-black/5"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label={`${brand} range`}>
            {["All", ...card.ranges.map((r) => r.id)].map((r) => {
              const on = range === r;
              return (
                <button
                  key={r}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setRange(r);
                    setFamily("All");
                    setLimit(PAGE);
                  }}
                  className={chip(on)}
                >
                  {on && (
                    <motion.span layoutId="dulux-range-pill" className="absolute inset-0 rounded-full bg-[#0A2463]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative whitespace-nowrap">{r}</span>
                </button>
              );
            })}
          </div>

          <div className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Colour family">
            {["All", ...familiesInView].map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={family === f}
                onClick={() => {
                  setFamily(f);
                  setLimit(PAGE);
                }}
                className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full border px-3.5 text-[11px] font-semibold transition-colors ${
                  family === f
                    ? "border-[#C4160F] bg-[#C4160F]/10 text-[#C4160F]"
                    : "border-[#0A2463]/10 bg-white text-[#0F172A]/75 hover:border-[#FFC20E]"
                }`}
              >
                {f === "All" ? "All families" : f}
              </button>
            ))}
          </div>

          <p className="mt-4 text-xs font-medium text-[#0F172A]/60" aria-live="polite">
            {filtered.length} colour{filtered.length === 1 ? "" : "s"}
          </p>

          <motion.ul layout className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 xl:grid-cols-5">
            <AnimatePresence mode="popLayout">
              {shown.map((c) => {
                const on = c.id === selected.id;
                return (
                  <motion.li
                    key={c.id}
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.22 }}
                  >
                    <button
                      type="button"
                      onClick={() => pick(c)}
                      aria-pressed={on}
                      aria-label={`${c.name}${c.code ? ` ${c.code}` : ""}`}
                      className={`group block w-full overflow-hidden rounded-2xl border bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                        on ? "border-[#0A2463] ring-2 ring-[#0A2463] ring-offset-2" : "border-[#0A2463]/10"
                      }`}
                    >
                      <span className="relative block aspect-[4/3]" style={{ backgroundColor: c.hex }}>
                        {on && (
                          <span className={`absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full ${isDark(c.hex) ? "bg-white/90 text-[#0A2463]" : "bg-[#0A2463] text-white"}`}>
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </span>
                      <span className="block px-2.5 py-2">
                        <span className="block truncate text-xs font-bold text-[#0F172A]">{c.name}</span>
                        <span className="block truncate font-mono text-[10px] text-[#0F172A]/55">{c.code || c.range}</span>
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#0A2463]/20 p-8 text-center text-sm text-[#0F172A]/60">
              No colours match. Try another name, or{" "}
              <button type="button" className="font-semibold text-[#0A2463] underline" onClick={() => { setQuery(""); setRange("All"); setFamily("All"); }}>
                reset filters
              </button>
              .
            </div>
          )}

          {filtered.length > limit && (
            <div className="mt-6 flex justify-center">
              <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn-primary">
                Show more colours ({filtered.length - limit} left)
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
