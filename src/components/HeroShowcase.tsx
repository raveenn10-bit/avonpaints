"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const DUR = 5000;
const EASE = [0.22, 1, 0.36, 1] as const;

const SLIDES = [
  {
    src: "dulux-pentalite", photo: "/images/hero-bg/bg-dulux-pentalite-showroom.webp", word: "PENTALITE", name: "Dulux Pentalite", tag: "Interior Emulsion",
    bg: "linear-gradient(120deg,#7A4B2E 0%,#B9825A 55%,#E2B48C 100%)", glow: "#FFD9B5",
    text: "Soft, smooth walls for every room in your home.", href: "/products?category=emulsion-paints",
  },
  {
    src: "multilac-platinum", photo: "/images/hero-bg/bg-multilac-platinum-showroom.webp", word: "PLATINUM", name: "Multilac Platinum", tag: "Premium Emulsion",
    bg: "linear-gradient(120deg,#1B1F2A 0%,#3C4456 55%,#7D8799 100%)", glow: "#D8DEE9",
    text: "A premium finish that keeps interiors looking new for longer.", href: "/products?category=emulsion-paints",
  },
  {
    src: "causeway-super-gloss-enamel", photo: "/images/hero-bg/bg-causeway-super-gloss-showroom.webp", word: "ENAMEL", name: "Causeway Super Gloss Enamel", tag: "Wood · Metal · Masonry",
    bg: "linear-gradient(120deg,#071A5E 0%,#1236A8 55%,#2E66E8 100%)", glow: "#7FB2FF",
    text: "High-gloss protection for doors, windows, gates and grills.", href: "/products?category=enamel-paints",
  },
  {
    src: "nippon-weatherbond", photo: "/images/hero-bg/bg-nippon-weatherbond-showroom.webp", word: "WEATHER", name: "Nippon Weatherbond", tag: "Exterior Protection",
    bg: "linear-gradient(120deg,#7A0E12 0%,#C0181D 55%,#EF4A3C 100%)", glow: "#FFB3A8",
    text: "Tough exterior colour that stands up to sun, rain and algae.", href: "/products?category=weather-shield-paints",
  },
  {
    src: "jat-woodcare-teak-stain", photo: "/images/hero-bg/bg-jat-woodcare-showroom.webp", word: "WOODCARE", name: "JAT Woodcare Teak Stain", tag: "Wood Care",
    bg: "linear-gradient(120deg,#3A1A08 0%,#7A3E14 55%,#B8692A 100%)", glow: "#FFC98A",
    text: "Bring out the natural grain of furniture, doors and panels.", href: "/products?category=water-based-wood-coatings",
  },
];

export function HeroShowcase() {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();
  const s = SLIDES[i];
  const stopped = hover || !!reduce;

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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: reduce ? 1 : 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "easeOut" }}
          >
            <Image src={s.photo} alt="" fill priority={i === 0} sizes="100vw" className="object-cover object-center" />
          </motion.div>
          {/* product colour tint over the showroom */}
          <div className="absolute inset-0 mix-blend-multiply opacity-70" style={{ background: s.bg }} />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent lg:via-black/20" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
        </motion.div>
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
          className="pointer-events-none absolute inset-x-0 top-[12%] select-none overflow-hidden whitespace-nowrap text-center font-display text-[26vw] font-extrabold leading-none tracking-tight lg:top-[18%] lg:text-[15vw]"
        >
          {s.word}
        </motion.span>
      </AnimatePresence>

      <div className="relative mx-auto grid h-full max-w-7xl grid-rows-[auto_1fr_auto] px-5 pb-12 pt-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-1 lg:items-center lg:gap-6 lg:px-8 lg:pb-0 lg:pt-0">
        {/* copy */}
        <div className="relative z-20 order-3 mt-5 text-center lg:order-1 lg:mt-0 lg:text-left">
          <span className="hidden items-center gap-2 rounded-full border border-white/30 lg:inline-flex bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFC20E]" /> Paintzone.lk · Delgoda
          </span>
          <h1 className="font-sinhala text-[1.6rem] font-bold leading-[1.45] sm:text-4xl lg:mt-4 lg:text-5xl lg:leading-[1.4]">ඔබේ නිවසට අලුත් වර්ණයක්</h1>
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
              <p className="mt-1 font-display text-xl font-bold sm:text-3xl">{s.name}</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-white/80 sm:text-base lg:mx-0">{s.text}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex justify-center gap-2.5 sm:gap-3 lg:justify-start">
            <Link href={s.href} className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-5 text-sm sm:px-6 font-bold text-[#0A2463] shadow-xl transition-transform hover:-translate-y-0.5">
              <span className="font-sinhala">නිෂ්පාදන බලන්න</span> <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/colours" className="inline-flex min-h-[48px] items-center rounded-full border border-white/40 bg-white/10 px-5 text-sm sm:px-6 font-semibold backdrop-blur-sm transition-colors hover:bg-white/20">
              Colour Explorer
            </Link>
          </div>
        </div>

        {/* big product rising from the bottom */}
        <div
          className="relative z-10 order-1 mt-6 h-[320px] sm:h-[400px] lg:mt-0 lg:order-2 lg:-mt-20 lg:h-[66%]"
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
        <div className="relative z-20 order-2 mt-4 flex justify-center lg:absolute lg:bottom-10 lg:right-8 lg:mt-0">
          <div className="flex gap-3 sm:gap-4" role="tablist" aria-label="Choose product">
            {SLIDES.map((sl, k) => (
              <button
                key={sl.src}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={sl.name}
                onClick={() => go(k)}
                className={`relative h-16 w-14 transition-all duration-500 sm:h-20 sm:w-16 ${
                  k === i ? "-translate-y-1.5 scale-110 opacity-100" : "opacity-55 hover:-translate-y-1 hover:opacity-90"
                }`}
              >
                <span className="relative block h-full w-full">
                  <Image src={`/images/floating/${sl.src}.webp`} alt="" fill sizes="64px" className="object-contain drop-shadow-[0_8px_10px_rgba(0,0,0,0.35)]" />
                </span>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
