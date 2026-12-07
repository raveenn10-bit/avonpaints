"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { sizePrice } from "./PriceTag";

const SLIDES = [
  { id: "dulux-pentalite", word: "PENTALITE", title: "Dulux Pentalite", tag: "Interior Emulsion", bg: "#2F6B3A", glow: "#8FD18B", chips: ["#B8E2A8", "#E8F5D8", "#6FBF73"], text: "Smooth interior finish with high coverage for everyday living spaces." },
  { id: "dulux-superkote-interior", word: "SUPERKOTE", title: "Dulux SuperKote", tag: "Interior Emulsion", bg: "#B7791F", glow: "#FFD45C", chips: ["#FFE08A", "#FFC20E", "#FF8A00"], text: "Bright, dependable interior emulsion for walls and ceilings." },
  { id: "dulux-weathershield", word: "WEATHERSHIELD", title: "Dulux Weathershield", tag: "Exterior Protection", bg: "#163A8A", glow: "#5AA9FF", chips: ["#9CC9FF", "#0A7CFF", "#DDEBFF"], text: "All-weather protection for exterior walls against sun, rain and algae." },
  { id: "multilac-premium-sheen-emulsion", word: "MULTILAC", title: "Multilac Premium Sheen", tag: "Interior Emulsion", bg: "#9F1D1D", glow: "#FF6B5A", chips: ["#FFB3A8", "#E1251B", "#FFC20E"], text: "Soft sheen interior emulsion that brings warmth to every room." },
  { id: "multilac-weather-guard", word: "WEATHERGUARD", title: "Multilac Weather Guard", tag: "Exterior Protection", bg: "#1E6B4E", glow: "#6EE7B7", chips: ["#A7F3D0", "#22A447", "#FFFFFF"], text: "Exterior emulsion with UV protection for long-lasting colour." },
];

const DUR = 5500;
const EASE = [0.22, 1, 0.36, 1] as const;
const CHIP_POS = [
  { l: "8%", t: "18%", s: 46, r: -14 },
  { l: "86%", t: "14%", s: 38, r: 18 },
  { l: "78%", t: "72%", s: 54, r: -8 },
  { l: "14%", t: "76%", s: 34, r: 22 },
  { l: "55%", t: "8%", s: 28, r: 10 },
];

export function ProductSpotlight() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const slide = SLIDES[i];
  const product = PRODUCTS.find((p) => p.id === slide.id);
  const price = product ? sizePrice(product, "1L") ?? sizePrice(product, product.sizes[0]) : null;

  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(i + 1), DUR);
    return () => clearTimeout(t);
  }, [i, paused, reduce, go]);

  return (
    <section aria-label="Product spotlight" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <motion.div
        animate={{ backgroundColor: slide.bg }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative overflow-hidden rounded-[28px] text-white shadow-2xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(i + 1);
          if (e.key === "ArrowLeft") go(i - 1);
        }}
      >
        {/* glow + vignette */}
        <motion.div
          aria-hidden="true"
          animate={{ background: `radial-gradient(circle at 50% 55%, ${slide.glow}66 0%, transparent 55%)` }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        />
        <div aria-hidden="true" className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.35)_100%)]" />

        {/* giant ghost word */}
        <AnimatePresence mode="popLayout">
          <motion.span
            key={slide.word}
            aria-hidden="true"
            initial={{ opacity: 0, x: reduce ? 0 : 120 }}
            animate={{ opacity: 0.14, x: 0 }}
            exit={{ opacity: 0, x: reduce ? 0 : -120 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="pointer-events-none absolute inset-x-0 top-[22%] overflow-hidden text-center whitespace-nowrap font-display text-[22vw] font-extrabold leading-none tracking-tight lg:text-[11rem]"
          >
            {slide.word}
          </motion.span>
        </AnimatePresence>

        {/* floating paint chips */}
        <AnimatePresence>
          {CHIP_POS.map((c, k) => (
            <motion.span
              key={`${slide.id}-${k}`}
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.4, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.7, delay: 0.1 + k * 0.06, ease: EASE }}
              className="pointer-events-none absolute hidden sm:block"
              style={{ left: c.l, top: c.t }}
            >
              <span
                className="float-y block rounded-xl border-[3px] border-white/80 shadow-xl"
                style={{ width: c.s, height: c.s * 1.25, backgroundColor: slide.chips[k % slide.chips.length], ["--r" as string]: `${c.r}deg`, animationDelay: `${k * 0.7}s` }}
              />
            </motion.span>
          ))}
        </AnimatePresence>

        <div className="relative grid min-h-[560px] items-center gap-6 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr_1fr] lg:p-12">
          {/* left copy */}
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="order-2 lg:order-1"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">{slide.tag}</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl">{slide.title}</h2>
              <p className="mt-3 max-w-xs text-sm text-white/80">{slide.text}</p>
              {price && (
                <p className="mt-4 text-sm text-white/80">
                  From <span className="font-display text-2xl font-bold text-white">Rs. {Math.round(price.sale).toLocaleString("en-LK")}</span>
                </p>
              )}
              <Link
                href={`/products/${product?.slug ?? ""}`}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#0A2463] shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Shop now <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* product */}
          <div className="relative order-1 flex h-[300px] items-center justify-center sm:h-[400px] lg:order-2">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: reduce ? 0 : 80, rotate: reduce ? 0 : -6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, y: reduce ? 0 : -60, rotate: reduce ? 0 : 6, scale: 0.9 }}
                transition={{ duration: 0.75, ease: EASE }}
                className="relative h-full w-full"
              >
                <Image
                  src={`/images/packshots/cut/${slide.id}.webp`}
                  alt={slide.title}
                  fill
                  sizes="(max-width: 1024px) 80vw, 420px"
                  className="object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* right: thumbnails */}
          <div className="order-3 lg:justify-self-end">
            <p className="font-display text-lg font-bold">Quality paints, ready to pick up</p>
            <p className="mt-1 max-w-[240px] text-xs text-white/70">Tap a pack to explore. All available at our Delgoda store.</p>
            <div className="mt-4 flex gap-2.5" role="tablist" aria-label="Choose product">
              {SLIDES.map((s, k) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={k === i}
                  aria-label={s.title}
                  onClick={() => go(k)}
                  className={`relative h-[72px] w-12 overflow-hidden rounded-xl border-2 bg-white/10 p-1 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 ${
                    k === i ? "border-white bg-white/25 scale-105" : "border-white/25"
                  }`}
                >
                  <span className="relative block h-full w-full">
                    <Image src={`/images/packshots/cut/${s.id}.webp`} alt="" fill sizes="48px" className="object-contain" />
                  </span>
                  {k === i && !paused && !reduce && (
                    <motion.span
                      key={`bar-${i}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: DUR / 1000, ease: "linear" }}
                      className="absolute inset-x-0 bottom-0 h-1 origin-left bg-white"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
