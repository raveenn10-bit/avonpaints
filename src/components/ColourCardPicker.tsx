"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X, Check } from "lucide-react";
import { DULUX_COLOURS, DULUX_RANGES } from "@/data/dulux-colours";
import { MULTILAC_COLOURS, MULTILAC_RANGES } from "@/data/multilac-colours";
import { NIPPOLAC_COLOURS, NIPPOLAC_RANGES } from "@/data/nippolac-colours";
import { WAPP_COLOURS, WAPP_RANGES } from "@/data/wapp-colours";
import type { CardColour } from "@/data/colour-card-types";

const CARDS = {
  Dulux: { colours: DULUX_COLOURS as CardColour[], ranges: DULUX_RANGES.map((r) => r.id as string), title: "Dulux Warna colour card" },
  Multilac: { colours: MULTILAC_COLOURS, ranges: MULTILAC_RANGES.map((r) => r.id), title: "Multilac colour card" },
  "Nippon Paint": { colours: NIPPOLAC_COLOURS, ranges: NIPPOLAC_RANGES.map((r) => r.id), title: "Nippon Paint Nippolac colour card" },
  WAPP: { colours: WAPP_COLOURS, ranges: WAPP_RANGES.map((r) => r.id), title: "WAPP waterproofing colour card" },
};

export function ColourCardPicker({
  brand, open, onClose, onPick, selectedId,
}: {
  brand: "Dulux" | "Multilac" | "Nippon Paint" | "WAPP"; open: boolean; onClose: () => void; onPick: (c: CardColour) => void; selectedId?: string;
}) {
  const card = CARDS[brand];
  const [q, setQ] = useState("");
  const [range, setRange] = useState("All");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return card.colours.filter(
      (c) => (range === "All" || c.range === range) && (!t || c.name.toLowerCase().includes(t) || c.code.toLowerCase().includes(t))
    );
  }, [card, q, range]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label={card.title}>
          <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div
            className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            <span aria-hidden="true" className="rainbow-bar h-1 shrink-0" />
            <div className="flex items-center justify-between gap-3 border-b border-[#0A2463]/10 px-5 py-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C4160F]">Choose a colour</p>
                <h2 className="font-display text-xl font-bold text-[#0A2463]">{card.title}</h2>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0A2463]/5 hover:bg-[#0A2463]/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3 px-5 pt-4">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]/45" />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search colour name or code"
                  aria-label="Search colours"
                  className="w-full rounded-full border border-[#0A2463]/15 py-2.5 pl-11 pr-4 text-sm outline-none focus:border-[#0A2463] focus:ring-2 focus:ring-[#FFC20E]"
                />
              </div>
              <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
                {["All", ...card.ranges].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    aria-pressed={range === r}
                    className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold ${range === r ? "bg-[#0A2463] text-white" : "bg-[#F4F7FC] text-[#0F172A]/80"}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#0F172A]/55">{list.length} colours</p>
            </div>
            <ul className="grid flex-1 grid-cols-3 gap-2.5 overflow-y-auto px-5 pb-5 pt-2 sm:grid-cols-5">
              {list.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => onPick(c)}
                    aria-label={`${c.name} ${c.code}`}
                    className={`block w-full overflow-hidden rounded-xl border bg-white text-left transition-shadow hover:shadow-md ${selectedId === c.id ? "border-[#0A2463] ring-2 ring-[#0A2463]" : "border-[#0A2463]/10"}`}
                  >
                    <span className="relative block aspect-[4/3]" style={{ backgroundColor: c.hex }}>
                      {selectedId === c.id && (
                        <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#0A2463]"><Check className="h-3 w-3" /></span>
                      )}
                    </span>
                    <span className="block px-2 py-1.5">
                      <span className="block truncate text-[11px] font-bold text-[#0F172A]">{c.name}</span>
                      <span className="block truncate font-mono text-[9px] text-[#0F172A]/50">{c.code || c.range}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="border-t border-[#0A2463]/10 px-5 py-2.5 text-[10px] text-[#0F172A]/50">Screen colours are approximate. Final shade is confirmed at our tinting machine.</p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
