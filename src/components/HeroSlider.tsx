"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, ArrowRight, Pause, Play } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/config";

interface HeroSlide {
  id: number;
  desktopImage: string;
  mobileImage: string;
  alt: string;
  headlineSi: string;
  subtextSi?: string;
  ctaLabelSi: string;
  ctaHref: string;
  external?: boolean;
}

const SLIDES: HeroSlide[] = [
  {
    id: 1,
    desktopImage: "/images/hero-desktop-01.webp",
    mobileImage: "/images/hero-mobile-01.webp",
    alt: "Luxury modern Sri Lankan living room painted in warm ivory and muted sage",
    headlineSi: "ඔබේ නිවසට අලුත් වර්ණයක්",
    subtextSi: "ගුණාත්මක තීන්ත සහ සියලුම හාඩ්වෙයාර් අවශ්‍යතා එකම තැනකින්.",
    ctaLabelSi: "නිෂ්පාදන බලන්න",
    ctaHref: "/products",
  },
  {
    id: 2,
    desktopImage: "/images/hero-desktop-02.webp",
    mobileImage: "/images/hero-mobile-02.webp",
    alt: "Premium architectural paint cans and buckets on studio platforms",
    headlineSi: "හොඳම වර්ණ. විශ්වාසනීය ගුණාත්මකභාවය.",
    ctaLabelSi: "අදම විමසන්න",
    ctaHref: buildWhatsAppUrl("හෙලෝ Avon Paint & Hardware, මට තීන්ත මිල ගණන් දැනගැනීමට අවශ්‍යයි."),
    external: true,
  },
  {
    id: 3,
    desktopImage: "/images/hero-desktop-03.webp",
    mobileImage: "/images/hero-mobile-03.webp",
    alt: "Modern Sri Lankan home exterior with weather-resistant paint finish",
    headlineSi: "ඔබේ නිවසට දිගුකාලීන ආරක්ෂාවක්",
    ctaLabelSi: "බාහිර තීන්ත බලන්න",
    ctaHref: "/products?category=exterior-paints",
  },
  {
    id: 4,
    desktopImage: "/images/hero-desktop-04.webp",
    mobileImage: "/images/hero-mobile-04.webp",
    alt: "Paint cans, natural bristle brushes, rollers and colour swatch cards",
    headlineSi: "ඔබේ සිහින නිවසට වර්ණ ගෙනෙන්න",
    subtextSi: "විශේෂ දීමනා සහ නවතම නිෂ්පාදන ගැන අදම විමසන්න.",
    ctaLabelSi: "විශේෂ දීමනා",
    ctaHref: "/offers",
  },
];

const SLIDE_MS = 6500;
const EASE = [0.22, 1, 0.36, 1] as const;
const SWATCHES = [
  { hex: "#D8C09D", r: "-8deg", cls: "right-[14%] top-[16%] h-20 w-14" },
  { hex: "#A9B9AD", r: "6deg", cls: "right-[6%] top-[34%] h-24 w-16" },
  { hex: "#C97860", r: "-4deg", cls: "right-[18%] top-[48%] h-16 w-12" },
];

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const go = useCallback((dir: 1 | -1) => {
    setActive((p) => (p + dir + SLIDES.length) % SLIDES.length);
  }, []);

  const isPaused = paused || userPaused;

  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => go(1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, isPaused, go]);

  const slide = SLIDES[active];

  const ctaClass = "btn-gold";

  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8" aria-label="Featured promotions" aria-roledescription="carousel">
      <div
        className={`relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#15343D] shadow-2xl shadow-[#15343D]/20 aspect-[4/5] sm:aspect-[16/8] lg:aspect-[21/9] ${isPaused ? "paused" : ""}`}
        style={{ ["--slide-duration" as string]: `${SLIDE_MS}ms` }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStart === null) return;
          const diff = touchStart - e.changedTouches[0].clientX;
          if (diff > 45) go(1);
          if (diff < -45) go(-1);
          setTouchStart(null);
        }}
      >
        {SLIDES.map((s, idx) => (
          <div
            key={s.id}
            aria-hidden={idx !== active}
            className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${
              idx === active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <div key={idx === active ? `on-${active}` : "off"} className={`absolute inset-0 ${idx === active ? "ken-burns" : ""}`}>
              <Image
                src={s.desktopImage}
                alt={s.alt}
                fill
                priority={idx === 0}
                sizes="(max-width: 640px) 100vw, 1280px"
                className="hidden sm:block object-cover"
              />
              <Image
                src={s.mobileImage}
                alt={s.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="block sm:hidden object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E252C]/90 via-[#0E252C]/40 to-transparent sm:bg-gradient-to-r sm:from-[#0E252C]/90 sm:via-[#0E252C]/50 sm:to-transparent" />
          </div>
        ))}

        {/* Decorative floating paint swatches */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[15] hidden lg:block">
          {SWATCHES.map((sw, i) => (
            <span
              key={sw.hex}
              className={`float-y absolute rounded-xl border-4 border-white/90 shadow-2xl ${sw.cls}`}
              style={{ backgroundColor: sw.hex, ["--r" as string]: sw.r, animationDelay: `${i * 0.8}s` }}
            />
          ))}
        </div>

        <div className="relative z-20 flex h-full items-end sm:items-center p-6 pb-14 sm:p-12 lg:p-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              className="max-w-xl text-white"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
                exit: { opacity: 0, y: reduce ? 0 : -12, transition: { duration: 0.25 } },
              }}
            >
              <motion.span
                variants={{ hidden: { opacity: 0, y: reduce ? 0 : 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D8C09D]/50 bg-[#D8C09D]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8C09D] backdrop-blur-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#D8C09D]" />
                <span className="sm:hidden">Avon · Delgoda</span>
                <span className="hidden sm:inline">Avon Paint &amp; Hardware · Delgoda</span>
              </motion.span>
              <motion.h1
                variants={{ hidden: { opacity: 0, y: reduce ? 0 : 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}
                className="font-sinhala text-[1.7rem] sm:text-4xl lg:text-5xl font-bold leading-[1.55] sm:leading-[1.5] text-white drop-shadow-sm"
              >
                {slide.headlineSi}
              </motion.h1>
              {slide.subtextSi && (
                <motion.p
                  variants={{ hidden: { opacity: 0, y: reduce ? 0 : 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
                  className="font-sinhala mt-4 text-sm sm:text-base text-[#FAF8F4]/90 leading-relaxed"
                >
                  {slide.subtextSi}
                </motion.p>
              )}
              <motion.div
                variants={{ hidden: { opacity: 0, y: reduce ? 0 : 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
                className="mt-6 flex flex-wrap gap-3"
              >
                {slide.external ? (
                  <a href={slide.ctaHref} target="_blank" rel="noopener noreferrer" className={ctaClass}>
                    <span className="font-sinhala">{slide.ctaLabelSi}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link href={slide.ctaHref} className={ctaClass}>
                    <span className="font-sinhala">{slide.ctaLabelSi}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                <Link
                  href="/colours"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Colour Explorer
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-8 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUserPaused((v) => !v)}
            aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
          >
            {userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous banner"
            className="hidden sm:flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next banner"
            className="hidden sm:flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Timed progress indicators */}
        <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-12 z-20 flex items-center gap-2">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={idx === active}
              className="group relative flex h-6 items-center"
            >
              <span
                className={`relative block h-1.5 overflow-hidden rounded-full transition-all duration-500 ${
                  idx === active ? "w-12 bg-white/30" : "w-5 bg-white/40 group-hover:bg-white/70"
                }`}
              >
                {idx === active && (
                  <span key={`p-${active}`} className="progress-fill absolute inset-0 rounded-full bg-[#D8C09D]" />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
