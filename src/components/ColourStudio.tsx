"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Plus,
  Minus,
  X,
  MessageCircle,
  ShoppingBag,
  Check,
  Sparkles,
  RotateCcw,
  Pipette,
  Sun,
  Moon,
  Copy,
} from "lucide-react";
import { COLOUR_EXPLORER_SWATCHES, type ColorSwatch } from "@/data/catalog";
import { buildWhatsAppUrl } from "@/lib/config";
import { useCart } from "@/lib/cart-context";

/* ---------- colour maths (mixing in linear RGB = closer to real pigment blending on screen) ---------- */

type RGB = [number, number, number];

function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex([r, g, b]: RGB): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

const toLin = (c: number) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
};
const fromLin = (v: number) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);

function mixColours(parts: { hex: string; parts: number }[]): string {
  const total = parts.reduce((a, p) => a + p.parts, 0);
  if (!total) return "#FFFFFF";
  const acc = [0, 0, 0];
  parts.forEach(({ hex, parts: w }) => {
    const rgb = hexToRgb(hex);
    for (let i = 0; i < 3; i++) acc[i] += toLin(rgb[i]) * (w / total);
  });
  return rgbToHex([fromLin(acc[0]), fromLin(acc[1]), fromLin(acc[2])]);
}

/** shade: -100 (black) … 0 … +100 (white) */
function applyShade(hex: string, shade: number): string {
  if (shade === 0) return hex;
  const target = shade > 0 ? "#FFFFFF" : "#000000";
  const amt = Math.abs(shade) / 100;
  return mixColours([
    { hex, parts: 1 - amt },
    { hex: target, parts: amt },
  ]);
}

function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map(toLin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/* ---------- options ---------- */

const ALL_SWATCHES: ColorSwatch[] = [
  ...COLOUR_EXPLORER_SWATCHES,
  { id: "base-white", name: "Brilliant White", family: "Modern Greys", hex: "#FFFFFF", code: "PZ-000" },
  { id: "base-black", name: "Deep Black", family: "Modern Greys", hex: "#1B1B1B", code: "PZ-999" },
];

const FAMILIES = Array.from(new Set(ALL_SWATCHES.map((s) => s.family)));
const FINISHES = ["Matt", "Silk / Sheen", "Semi-Gloss", "Gloss"] as const;
const SURFACES = ["Interior", "Exterior"] as const;
const SIZES = ["1L", "4L", "10L", "20L"] as const;
const MAX_INGREDIENTS = 5;
const SAVED_KEY = "paintzone_custom_colours_v1";
const LEGACY_SAVED_KEYS = ["painzone_custom_colours_v1", "avon_custom_colours_v1"];

interface Ingredient {
  swatch: ColorSwatch;
  parts: number;
}

interface SavedColour {
  name: string;
  hex: string;
  recipe: string;
}

const STARTER: Ingredient[] = [
  { swatch: COLOUR_EXPLORER_SWATCHES.find((s) => s.family === "Greens") ?? COLOUR_EXPLORER_SWATCHES[0], parts: 3 },
  { swatch: COLOUR_EXPLORER_SWATCHES.find((s) => s.family === "Warm Neutrals") ?? COLOUR_EXPLORER_SWATCHES[1], parts: 1 },
];

export function ColourStudio() {
  const { addItem, openDrawer } = useCart();
  const [mix, setMix] = useState<Ingredient[]>(STARTER);
  const [family, setFamily] = useState<string>("All");
  const [shade, setShade] = useState(0);
  const [colourName, setColourName] = useState("");
  const [finish, setFinish] = useState<(typeof FINISHES)[number]>("Matt");
  const [surface, setSurface] = useState<(typeof SURFACES)[number]>("Interior");
  const [size, setSize] = useState<(typeof SIZES)[number]>("4L");
  const [qty, setQty] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [added, setAdded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState<SavedColour[]>([]);
  const [pickerHex, setPickerHex] = useState("#C97860");

  useEffect(() => {
    try {
      const raw =
        localStorage.getItem(SAVED_KEY) ??
        LEGACY_SAVED_KEYS.map((key) => localStorage.getItem(key)).find(Boolean);
      if (raw) setSaved(JSON.parse(raw));
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  const baseHex = useMemo(() => mixColours(mix.map((m) => ({ hex: m.swatch.hex, parts: m.parts }))), [mix]);
  const finalHex = useMemo(() => applyShade(baseHex, shade), [baseHex, shade]);
  const [r, g, b] = hexToRgb(finalHex);
  const onDark = luminance(finalHex) < 0.36;
  const totalParts = mix.reduce((a, m) => a + m.parts, 0);
  const displayName = colourName.trim() || "My Custom Shade";

  const recipeText = mix
    .map((m) => `${m.swatch.name} (${m.swatch.hex}) × ${m.parts} part${m.parts > 1 ? "s" : ""}`)
    .join(" + ");
  const shadeText = shade === 0 ? "" : shade > 0 ? ` | Lightened ${shade}%` : ` | Darkened ${Math.abs(shade)}%`;

  const visibleSwatches = family === "All" ? ALL_SWATCHES : ALL_SWATCHES.filter((s) => s.family === family);

  useEffect(() => {
    const onAdd = (e: Event) => {
      const swatch = (e as CustomEvent<ColorSwatch>).detail;
      if (!swatch?.hex) return;
      setMix((prev) => {
        if (prev.some((m) => m.swatch.hex === swatch.hex)) return prev;
        const next = [...prev, { swatch, parts: 2 }];
        return next.length > MAX_INGREDIENTS ? next.slice(next.length - MAX_INGREDIENTS) : next;
      });
    };
    window.addEventListener("paintzone:studio-add", onAdd);
    return () => window.removeEventListener("paintzone:studio-add", onAdd);
  }, []);

  const addIngredient = (swatch: ColorSwatch) => {
    setMix((prev) => {
      const found = prev.find((m) => m.swatch.hex === swatch.hex);
      if (found) return prev.map((m) => (m.swatch.hex === swatch.hex ? { ...m, parts: Math.min(10, m.parts + 1) } : m));
      if (prev.length >= MAX_INGREDIENTS) return prev;
      return [...prev, { swatch, parts: 1 }];
    });
  };

  const setParts = (hex: string, parts: number) =>
    setMix((prev) => prev.map((m) => (m.swatch.hex === hex ? { ...m, parts: Math.max(1, Math.min(10, parts)) } : m)));

  const removeIngredient = (hex: string) => setMix((prev) => prev.filter((m) => m.swatch.hex !== hex));

  const addPicked = () => {
    const hex = pickerHex.toUpperCase();
    addIngredient({ id: `pick-${hex}`, name: `Custom ${hex}`, family: "Modern Greys", hex, code: "PICK" });
  };

  const reset = () => {
    setMix(STARTER);
    setShade(0);
    setColourName("");
  };

  const persistSaved = (list: SavedColour[]) => {
    setSaved(list);
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(list));
    } catch {
      /* ignore */
    }
  };

  const saveColour = () => {
    const entry = { name: displayName, hex: finalHex, recipe: recipeText + shadeText };
    persistSaved([entry, ...saved.filter((s) => s.hex !== finalHex)].slice(0, 8));
  };

  const copyHex = async () => {
    try {
      await navigator.clipboard.writeText(finalHex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* ignore */
    }
  };

  const orderMessage = [
    "Hello Paintzone.lk (Delgoda),",
    "I would like to ORDER a custom mixed paint colour:",
    "",
    `🎨 Colour name: ${displayName}`,
    `• Final colour: ${finalHex} (RGB ${r}, ${g}, ${b})`,
    `• Mix recipe: ${recipeText}${shadeText}`,
    `• Surface: ${surface}`,
    `• Finish: ${finish}`,
    `• Size: ${size}  |  Quantity: ${qty}`,
    customerName.trim() ? `• Name: ${customerName.trim()}` : "",
    customerPhone.trim() ? `• Contact: ${customerPhone.trim()}` : "",
    "",
    "Please confirm the closest tinting match, price and pickup/delivery details. Thank you!",
  ]
    .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
    .filter((l) => l !== undefined)
    .join("\n");

  const handleAddToCart = () => {
    addItem({
      productId: `custom-${finalHex}-${finish}-${surface}`,
      slug: "custom-colour",
      name: `Custom Mixed Colour — ${displayName} (${surface}, ${finish})`,
      brand: "Paintzone Colour Studio",
      image: "/images/colour-explorer-room.webp",
      size,
      colorName: `${displayName} ${finalHex} · ${recipeText}${shadeText}`,
      colorHex: finalHex,
      quantity: qty,
    });
    setAdded(true);
    saveColour();
    openDrawer();
  };

  const chip = (on: boolean) =>
    `min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
      on ? "bg-[#15343D] text-white shadow-md" : "bg-[#FAF8F4] text-[#202529] hover:bg-[#D8C09D]/30"
    }`;

  return (
    <section id="colour-studio" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="relative overflow-hidden rounded-[28px] border border-[#15343D]/10 bg-white shadow-sm">
        {/* Header */}
        <div className="relative overflow-hidden bg-[#15343D] px-5 py-8 sm:px-10 text-white">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#D8C09D]/15 blur-3xl" />
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow-light">
                <Sparkles className="h-3.5 w-3.5" /> Paintzone Colour Studio
              </span>
              <h2 className="font-display mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
                Create your own colour
              </h2>
              <p className="font-sinhala mt-2 max-w-2xl text-sm sm:text-base text-white/75">
                Palette එකේ වර්ණ මිශ්‍ර කරලා ඔබටම අවශ්‍ය වර්ණය හදාගන්න. ඊට පස්සේ එය WhatsApp හරහා කෙලින්ම ඇණවුම් කරන්න.
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-white/25 px-5 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10 lg:self-auto"
            >
              <RotateCcw className="h-4 w-4" /> Start over
            </button>
          </div>
        </div>

        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:p-10">
          {/* ---------- LEFT: live result ---------- */}
          <div className="min-w-0 lg:col-span-6 lg:sticky lg:top-24 self-start space-y-5">
            <div className="relative overflow-hidden rounded-[22px] bg-[#FAF8F4] aspect-[16/10] shadow-md">
              <Image
                src="/images/colour-explorer-room.webp"
                alt="Room preview showing your custom mixed wall colour"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                className="absolute pointer-events-none transition-colors duration-500"
                style={{
                  left: "14.8%",
                  top: "10.3%",
                  width: "44.8%",
                  height: "70.3%",
                  backgroundColor: finalHex,
                  mixBlendMode: "multiply",
                  opacity: 0.9,
                }}
              />
              <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                Live wall preview
              </span>
            </div>

            {/* Big swatch card */}
            <motion.div
              layout
              className="relative overflow-hidden rounded-[22px] p-5 sm:p-6 shadow-lg transition-colors duration-500"
              style={{ backgroundColor: finalHex, color: onDark ? "#FFFFFF" : "#202529" }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <label htmlFor="colour-name" className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-75">
                    Name your colour
                  </label>
                  <input
                    id="colour-name"
                    value={colourName}
                    onChange={(e) => setColourName(e.target.value.slice(0, 40))}
                    placeholder="My Custom Shade"
                    className={`font-display mt-1 w-full min-w-0 bg-transparent text-2xl sm:text-3xl font-semibold outline-none ${
                      onDark ? "placeholder:text-white/60" : "placeholder:text-[#202529]/50"
                    }`}
                  />
                </div>
                <button
                  type="button"
                  onClick={copyHex}
                  aria-label="Copy colour code"
                  className={`flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-bold backdrop-blur-sm transition-colors ${
                    onDark ? "bg-white/15 hover:bg-white/25" : "bg-black/10 hover:bg-black/15"
                  }`}
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span className="font-mono">{finalHex}</span>
                </button>
              </div>
              <p className="mt-3 font-mono text-xs opacity-75">
                RGB {r}, {g}, {b} · {mix.length} colour{mix.length > 1 ? "s" : ""} · {totalParts} parts
              </p>
              {/* recipe bar */}
              <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full ring-1 ring-black/10">
                {mix.map((m) => (
                  <motion.span
                    key={m.swatch.hex}
                    layout
                    className="h-full"
                    style={{ backgroundColor: m.swatch.hex, width: `${(m.parts / totalParts) * 100}%` }}
                  />
                ))}
              </div>
            </motion.div>

            {saved.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#202529]/60">My saved colours</p>
                <div className="flex flex-wrap gap-2">
                  {saved.map((s) => (
                    <span
                      key={s.hex}
                      className="inline-flex items-center gap-2 rounded-full border border-[#15343D]/10 bg-[#FAF8F4] py-1 pl-1 pr-1.5 text-xs font-semibold text-[#202529]"
                    >
                      <span className="h-6 w-6 rounded-full border border-black/10" style={{ backgroundColor: s.hex }} />
                      {s.name}
                      <button
                        type="button"
                        aria-label={`Remove ${s.name}`}
                        onClick={() => persistSaved(saved.filter((x) => x.hex !== s.hex))}
                        className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-black/10"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ---------- RIGHT: controls ---------- */}
          <div className="min-w-0 lg:col-span-6 space-y-7">
            {/* Step 1 */}
            <div>
              <StepTitle n={1} title="Tap colours to add to your mix" si="මිශ්‍ර කිරීමට වර්ණ තෝරන්න" />
              <div className="mt-3 flex flex-wrap gap-2">
                {["All", ...FAMILIES].map((f) => (
                  <button key={f} type="button" onClick={() => setFamily(f)} aria-pressed={family === f} className={chip(family === f)}>
                    {f}
                  </button>
                ))}
              </div>
              <motion.div layout className="mt-4 grid grid-cols-5 gap-2.5 sm:grid-cols-7">
                <AnimatePresence mode="popLayout">
                  {visibleSwatches.map((s) => {
                    const inMix = mix.some((m) => m.swatch.hex === s.hex);
                    return (
                      <motion.button
                        layout
                        key={s.id}
                        type="button"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => addIngredient(s)}
                        title={`${s.name} ${s.hex}`}
                        aria-label={`Add ${s.name} to mix`}
                        className={`group relative aspect-square rounded-2xl border shadow-sm transition-shadow hover:shadow-lg ${
                          inMix ? "border-[#15343D] ring-2 ring-[#15343D] ring-offset-2" : "border-black/10"
                        }`}
                        style={{ backgroundColor: s.hex }}
                      >
                        <span
                          className={`absolute inset-0 flex items-center justify-center rounded-2xl opacity-0 transition-opacity group-hover:opacity-100 ${
                            luminance(s.hex) < 0.36 ? "text-white" : "text-[#202529]"
                          }`}
                        >
                          <Plus className="h-5 w-5" />
                        </span>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </motion.div>

              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-dashed border-[#15343D]/20 p-3">
                <Pipette className="h-4 w-4 shrink-0 text-[#15343D]" aria-hidden="true" />
                <label htmlFor="free-pick" className="text-xs font-semibold text-[#202529]/80">
                  Or pick any colour
                </label>
                <input
                  id="free-pick"
                  type="color"
                  value={pickerHex}
                  onChange={(e) => setPickerHex(e.target.value)}
                  className="h-10 w-12 cursor-pointer rounded-lg border border-black/10 bg-transparent"
                />
                <button type="button" onClick={addPicked} className="ml-auto inline-flex min-h-[40px] items-center gap-1 rounded-full bg-[#15343D] px-4 text-xs font-semibold text-white hover:bg-[#0E252C]">
                  <Plus className="h-3.5 w-3.5" /> Add
                </button>
              </div>
              {mix.length >= MAX_INGREDIENTS && (
                <p className="mt-2 text-xs text-[#A85A43]">Up to {MAX_INGREDIENTS} colours per mix — remove one to add another.</p>
              )}
            </div>

            {/* Step 2 */}
            <div>
              <StepTitle n={2} title="Adjust the mix ratio" si="මිශ්‍රණ අනුපාතය සකසන්න" />
              <ul className="mt-3 space-y-2.5">
                <AnimatePresence initial={false}>
                  {mix.map((m) => (
                    <motion.li
                      key={m.swatch.hex}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-center gap-3 rounded-2xl border border-[#15343D]/10 bg-[#FAF8F4] p-2.5"
                    >
                      <span className="h-10 w-10 shrink-0 rounded-xl border border-black/10" style={{ backgroundColor: m.swatch.hex }} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#202529]">{m.swatch.name}</p>
                        <p className="text-[11px] text-[#202529]/60">
                          {Math.round((m.parts / totalParts) * 100)}% of mix
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={`Less ${m.swatch.name}`}
                          onClick={() => setParts(m.swatch.hex, m.parts - 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#15343D] shadow-sm hover:bg-[#D8C09D]/40"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-12 text-center text-sm font-bold tabular-nums text-[#202529]">
                          {m.parts} pt
                        </span>
                        <button
                          type="button"
                          aria-label={`More ${m.swatch.name}`}
                          onClick={() => setParts(m.swatch.hex, m.parts + 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#15343D] shadow-sm hover:bg-[#D8C09D]/40"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${m.swatch.name}`}
                          disabled={mix.length === 1}
                          onClick={() => removeIngredient(m.swatch.hex)}
                          className="ml-1 flex h-9 w-9 items-center justify-center rounded-full text-[#202529]/50 hover:bg-black/5 hover:text-[#A85A43] disabled:opacity-30"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <div className="mt-4 rounded-2xl border border-[#15343D]/10 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-[#202529]/75">
                  <span className="inline-flex items-center gap-1.5"><Moon className="h-3.5 w-3.5" /> Darker</span>
                  <label htmlFor="shade" className="text-[#202529]">
                    Light / Dark {shade !== 0 && <span className="text-[#A85A43]">({shade > 0 ? "+" : ""}{shade}%)</span>}
                  </label>
                  <span className="inline-flex items-center gap-1.5">Lighter <Sun className="h-3.5 w-3.5" /></span>
                </div>
                <input
                  id="shade"
                  type="range"
                  min={-60}
                  max={60}
                  step={5}
                  value={shade}
                  onChange={(e) => setShade(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full accent-[#15343D]"
                  style={{ background: `linear-gradient(90deg, ${applyShade(baseHex, -60)}, ${baseHex}, ${applyShade(baseHex, 60)})` }}
                />
              </div>
            </div>

            {/* Step 3 */}
            <div>
              <StepTitle n={3} title="Choose paint & send your order" si="තීන්ත වර්ගය තෝරා ඇණවුම යවන්න" />
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <OptionGroup label="Surface" options={SURFACES} value={surface} onChange={setSurface} chip={chip} />
                <OptionGroup label="Finish" options={FINISHES} value={finish} onChange={setFinish} chip={chip} />
                <OptionGroup label="Tin size" options={SIZES} value={size} onChange={setSize} chip={chip} />
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#202529]/60">Quantity</p>
                  <div className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4] p-1">
                    <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm hover:bg-[#D8C09D]/40">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-bold tabular-nums">{qty}</span>
                    <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))} className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm hover:bg-[#D8C09D]/40">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="cust-name" className="mb-1.5 block text-xs font-semibold text-[#202529]/75">
                    Your name <span className="font-normal text-[#202529]/50">(optional)</span>
                  </label>
                  <input
                    id="cust-name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value.slice(0, 60))}
                    autoComplete="name"
                    className="w-full rounded-xl border border-[#15343D]/15 bg-white px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#15343D] focus:ring-2 focus:ring-[#D8C09D]"
                  />
                </div>
                <div>
                  <label htmlFor="cust-phone" className="mb-1.5 block text-xs font-semibold text-[#202529]/75">
                    Phone <span className="font-normal text-[#202529]/50">(optional)</span>
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    inputMode="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value.slice(0, 20))}
                    autoComplete="tel"
                    className="w-full rounded-xl border border-[#15343D]/15 bg-white px-4 py-2.5 text-sm outline-none transition-shadow focus:border-[#15343D] focus:ring-2 focus:ring-[#D8C09D]"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={saveColour}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5A]"
                >
                  <MessageCircle className="h-5 w-5" />
                  Order on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 ${
                    added ? "bg-[#2F6B4F]" : "bg-[#15343D] hover:bg-[#0E252C]"
                  }`}
                >
                  {added ? <Check className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5 text-[#D8C09D]" />}
                  {added ? "Added to cart" : "Add to cart"}
                </button>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-[#202529]/60">
                Our tinting team will match your mix to the closest machine-tinted shade and confirm before mixing. Screen colours may differ slightly from real paint.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepTitle({ n, title, si }: { n: number; title: string; si: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D8C09D] text-sm font-bold text-[#15343D]">
        {n}
      </span>
      <div>
        <h3 className="text-base font-bold text-[#202529]">{title}</h3>
        <p className="font-sinhala text-xs text-[#A85A43]">{si}</p>
      </div>
    </div>
  );
}

function OptionGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  chip,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  chip: (on: boolean) => string;
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#202529]/60">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" onClick={() => onChange(o)} aria-pressed={value === o} className={chip(value === o)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
