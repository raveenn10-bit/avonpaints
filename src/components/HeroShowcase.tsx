"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Pause, Play } from "lucide-react";

const DUR = 5000;
const EASE = [0.22, 1, 0.36, 1] as const;

const SLIDES = [
  {
    src: "dulux-pentalite", word: "PENTALITE", name: "Dulux Pentalite", tag: "Interior Emulsion",
    bg: "linear-gradient(120deg,#7A4B2E 0%,#B9825A 55%,#E2B48C 100%)", glow: "#FFD9B5",
    text: "Soft, smooth walls for every room in your home.", href: "/products?category=emulsion-paints",
  },
  {
    src: "multilac-platinum", word: "PLATINUM", name: "Multilac Platinum", tag: "Premium Emulsion",
    bg: "linear-gradient(120deg,#1B1F2A 0%,#3C4456 55%,#7D8799 100%)", glow: "#D8DEE9",
    text: "A premium finish that keeps interiors looking new for longer.", href: "/products?category=emulsion-paints",
  },
  {
    src: "causeway-super-gloss-enamel", word: "ENAMEL", name: "Causeway Super Gloss Enamel", tag: "Wood · Metal · Masonry",
    bg: "linear-gradient(120deg,#071A5E 0%,#1236A8 55%,#2E66E8 100%)", glow: "#7FB2FF",
    text: "High-gloss protection for doors, windows, gates and grills.", href: "/products?category=enamel-paints",
  },
  {
    src: "nippon-weatherbond", word: "WEATHER", name: "Nippon Weatherbond", tag: "Exterior Protection",
    bg: "linear-gradient(120deg,#7A0E12 0%,#C0181D 55%,#EF4A3C 100%)", glow: "#FFB3A8",
    text: "Tough exterior colour that stands up to sun, rain and algae.", href: "/products?category=weather-shield-paints",
  },
  {
    src: "jat-woodcare-teak-stain", word: "WOODCARE", name: "JAT Woodcare Teak Stain", tag: "Wood Care",
    bg: "linear-gradient(120deg,#3A1A08 0%,#7A3E14 55%,#B8692A 100%)", glow: "#FFC98A",
    text: "Bring out the natural grain of furniture, doors and panels.", href: "/products?category=water-based-wood-coatings",
  },
];

export function HeroShowcase() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();
  const s = SLIDES[i];
  const stopped = paused || hover || !!reduce;

  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (stopped) return;
    const t = setTimeout(() => go(i + 1), DUR);
    return () => clearTimeout(t);
  }, [i, stopped, go]);

  return (
    <section
      aria-label="Featured paints"
      aria-roledescription="carousel"
      className="relative w-full overflow-hidden text-white lg:h-[calc(100svh-6.25rem)] lg:min-h-[620px] lg:max-h-[1000px]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
    >
      {/* colour background crossfade */}
      <AnimatePresence initial={false}>
        <motion.div
          key={s.src}
          className="absolute inset-0"
          style={{ background: s.bg }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      </AnimatePresence>
      <div aria-hidden="true" className="absolute inset-0 [background:radial-gradient(ellipse_at_70%_55%,transparent_35%,rgba(0,0,0,0.45)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] mix-blend-overlay [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22><filter id=%22n%22><feTurbulence baseFrequency=%220.9%22 numOctaves=%222%22/></filter><rect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22/></svg>')]" />

      {/* giant ghost word */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={s.word}
          aria-hidden="true"
          initial={{ opacity: 0, x: reduce ? 0 : 160 }}
          animate={{ opacity: 0.13, x: 0 }}
          exit={{ opacity: 0, x: reduce ? 0 : -160 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="pointer-events-none absolute inset-x-0 top-[14%] select-none overflow-hidden whitespace-nowrap text-center font-display text-[26vw] font-extrabold leading-none tracking-tight lg:top-[18%] lg:text-[15vw]"
        >
          {s.word}
        </motion.span>
      </AnimatePresence>

      <div className="relative mx-auto grid h-full max-w-7xl grid-rows-[auto_1fr_auto] px-5 pb-10 pt-6 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-1 lg:items-center lg:gap-6 lg:px-8 lg:pb-0 lg:pt-0">
        {/* copy */}
        <div className="relative z-20 order-2 lg:order-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFC20E]" /> Paintzone.lk · Delgoda
          </span>
          <h1 className="font-sinhala mt-4 text-[1.9rem] font-bold leading-[1.45] sm:text-5xl sm:leading-[1.4]">ඔබේ නිවසට අලුත් වර්ණයක්</h1>
          <AnimatePresence mode="wait">
            <motion.div
              key={s.src}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="mt-4"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">{s.tag}</p>
              <p className="mt-1 font-display text-2xl font-bold sm:text-3xl">{s.name}</p>
              <p className="mt-2 max-w-md text-sm text-white/80 sm:text-base">{s.text}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={s.href} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#0A2463] shadow-xl transition-transform hover:-translate-y-0.5">
              <span className="font-sinhala">නිෂ්පාදන බලන්න</span> <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/colours" className="inline-flex min-h-[48px] items-center rounded-full border border-white/40 bg-white/10 px-6 text-sm font-semibold backdrop-blur-sm transition-colors hover:bg-white/20">
              Colour Explorer
            </Link>
          </div>
        </div>

        {/* big product rising from the bottom */}
        <div
          className="relative z-10 order-1 h-[300px] sm:h-[380px] lg:order-2 lg:h-[72%]"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <motion.div
            aria-hidden="true"
            animate={{ background: `radial-gradient(circle at 50% 55%, ${s.glow}55 0%, transparent 60%)` }}
            transition={{ duration: 0.9 }}
            className="absolute -inset-10"
          />
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={s.src}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: "70%", rotate: -12, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-45%", rotate: 10, scale: 0.9 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <div className="float-y relative h-full w-full" style={{ animationDuration: "6s", ["--r" as string]: "0deg" }}>
                <Image
                  src={`/images/floating/${s.src}.webp`}
                  alt={s.name}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 1024px) 80vw, 560px"
                  className="object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.5)]"
                />
              </div>
            </motion.div>
          </AnimatePresence>
          {/* floor shadow */}
          <div aria-hidden="true" className="absolute bottom-[-4%] left-1/2 h-8 w-[55%] -translate-x-1/2 rounded-[50%] bg-black/35 blur-xl" />
        </div>

        {/* thumbnails + controls */}
        <div className="relative z-20 order-3 mt-6 flex flex-wrap items-center gap-3 lg:absolute lg:bottom-10 lg:right-8 lg:mt-0">
          <div className="flex gap-2" role="tablist" aria-label="Choose product">
            {SLIDES.map((sl, k) => (
              <button
                key={sl.src}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={sl.name}
                onClick={() => go(k)}
                className={`relative h-14 w-12 overflow-hidden rounded-xl border-2 p-1 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 sm:h-[76px] sm:w-16 ${
                  k === i ? "border-white bg-white/30 -translate-y-1" : "border-white/25 bg-white/10"
                }`}
              >
                <span className="relative block h-full w-full">
                  <Image src={`/images/floating/${sl.src}.webp`} alt="" fill sizes="64px" className="object-contain" />
                </span>
                {k === i && !stopped && (
                  <motion.span
                    key={`bar-${i}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: DUR / 1000, ease: "linear" }}
                    className="absolute inset-x-0 bottom-0 h-1 origin-left bg-[#FFC20E]"
                  />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play" : "Pause"}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-md hover:bg-white/25"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}
