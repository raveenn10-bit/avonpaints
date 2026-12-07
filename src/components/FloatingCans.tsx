"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

// depth: 1 = front, 0 = back. Positions are % of the hero.
const CANS = [
  { src: "multilac-platinum", name: "Multilac Platinum", tag: "Premium Emulsion", left: 62, top: 16, w: 190, rot: -8, depth: 0.55 },
  { src: "dulux-pentalite", name: "Dulux Pentalite", tag: "Interior Emulsion", left: 78, top: 8, w: 170, rot: 7, depth: 0.4 },
  { src: "causeway-super-gloss-enamel", name: "Causeway Super Gloss", tag: "Enamel · Wood & Metal", left: 70, top: 46, w: 230, rot: -4, depth: 1 },
  { src: "nippon-weatherbond", name: "Nippon Weatherbond", tag: "Exterior Protection", left: 86, top: 44, w: 175, rot: 9, depth: 0.7 },
  { src: "jat-woodcare-teak-stain", name: "JAT Woodcare Teak Stain", tag: "Wood Care", left: 57, top: 58, w: 150, rot: 12, depth: 0.35 },
];

function Can({ c, i, mx, my, scrollY, reduce, active, anyActive }: {
  c: (typeof CANS)[number]; i: number; active: boolean; anyActive: boolean;
  mx: ReturnType<typeof useSpring>; my: ReturnType<typeof useSpring>;
  scrollY: ReturnType<typeof useScroll>["scrollY"]; reduce: boolean | null;
}) {
  const range = 18 + c.depth * 30;
  const x = useTransform(mx, [-1, 1], [-range, range]);
  const yMouse = useTransform(my, [-1, 1], [-range * 0.6, range * 0.6]);
  const yScroll = useTransform(scrollY, [0, 800], [0, -120 * c.depth]);
  const y = useTransform([yMouse, yScroll] as never, ([a, b]: number[]) => a + b);

  return (
    <motion.div
      className="absolute"
      style={{ left: `${c.left}%`, top: `${c.top}%`, width: c.w, zIndex: active ? 20 : Math.round(c.depth * 10), x: reduce ? 0 : x, y: reduce ? 0 : y }}
      initial={reduce ? false : { opacity: 0, y: 80, rotate: c.rot - 10, scale: 0.85 }}
      animate={{
        opacity: 1,
        filter: anyActive && !active ? "brightness(0.72) saturate(0.85)" : "brightness(1) saturate(1)",
        rotate: active ? 0 : c.rot,
        scale: active ? 1.18 : 1,
      }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <AnimatePresence>
        {active && (
          <>
            {/* tap ripple */}
            <motion.span
              key="ripple"
              className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80"
              initial={{ scale: 0.3, opacity: 0.9 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
          </>
        )}
      </AnimatePresence>
      <div className="float-y" style={{ animationDuration: `${5 + i * 0.7}s`, animationDelay: `${i * 0.4}s`, ["--r" as string]: "0deg" }}>
        <Image
          src={`/images/floating/${c.src}.webp`}
          alt=""
          width={c.w}
          height={Math.round(c.w * 1.15)}
          priority={i < 2}
          className="h-auto w-full"
          style={{
            filter: `drop-shadow(0 ${20 + c.depth * 25}px ${25 + c.depth * 20}px rgba(0,0,0,${0.35 + c.depth * 0.2}))${c.depth < 0.45 ? " blur(0.6px) brightness(0.9)" : ""}`,
          }}
        />
      </div>
    </motion.div>
  );
}

/** Decorative floating paint cans for the hero (desktop). */
export function FloatingCans() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 });
  const { scrollY } = useScroll();
  const [active, setActive] = useState(-1);

  // Auto "tap" a can every 5 seconds.
  useEffect(() => {
    if (reduce) return;
    const first = setTimeout(() => setActive(2), 1800);
    const t = setInterval(() => setActive((a) => (a + 1) % CANS.length), 5000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rawX, rawY]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[15] hidden overflow-hidden lg:block">
      <div className="absolute right-[2%] top-1/2 h-[70%] w-[42%] -translate-y-1/2 rounded-full bg-[#FFC20E]/10 blur-3xl" />
      {/* active product caption */}
      <div className="absolute bottom-[7%] left-[57%] z-30 w-[260px]">
        <AnimatePresence mode="wait">
          {active >= 0 && (
            <motion.div
              key={CANS[active].src}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-2xl backdrop-blur"
            >
              <span className="rainbow-bar h-9 w-1 shrink-0 rounded-full" />
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#C4160F]">{CANS[active].tag}</span>
                <span className="block truncate font-display text-base font-bold text-[#0A2463]">{CANS[active].name}</span>
              </span>
              <span className="ml-auto text-xs font-bold tabular-nums text-[#0F172A]/40">
                {String(active + 1).padStart(2, "0")}/{String(CANS.length).padStart(2, "0")}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {CANS.map((c, i) => (
        <Can key={c.src} c={c} i={i} mx={mx} my={my} scrollY={scrollY} reduce={reduce} active={active === i} anyActive={active >= 0} />
      ))}
    </div>
  );
}
