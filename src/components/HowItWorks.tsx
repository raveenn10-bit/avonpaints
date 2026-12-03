"use client";

import React from "react";
import { Search, MessageCircle, Truck, ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";
import { buildWhatsAppUrl } from "@/lib/config";

const STEPS = [
  { icon: Search, titleSi: "තෝරන්න", title: "Pick your products", text: "Browse paints, colours and tools, then add them to your list." },
  { icon: MessageCircle, titleSi: "WhatsApp කරන්න", title: "Send via WhatsApp", text: "Your list goes to us in one tap. We reply with prices and stock." },
  { icon: Truck, titleSi: "ලබාගන්න", title: "Pick up or deliver", text: "Collect at our Delgoda store or ask about local delivery." },
];

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#15343D] py-16 sm:py-20 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D8C09D]/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C97860]/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow-light justify-center">How ordering works</span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
            Three steps to a fresh new look
          </h2>
          <p className="font-sinhala mt-3 text-sm sm:text-base text-white/75">
            පියවර තුනකින් ඔබේ ඇණවුම සම්පූර්ණ කරන්න.
          </p>
        </Reveal>

        <Stagger className="relative mt-12 grid gap-5 md:grid-cols-3">
          <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-8 hidden h-px border-t border-dashed border-[#D8C09D]/40 md:block" />
          {STEPS.map(({ icon: Icon, title, titleSi, text }, i) => (
            <StaggerItem key={title}>
              <div className="relative h-full rounded-[24px] border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.08]">
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D8C09D] text-[#15343D] shadow-lg shadow-black/20">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#C97860] text-xs font-bold text-white ring-4 ring-[#15343D]">
                    {i + 1}
                  </span>
                </span>
                <p className="font-sinhala mt-5 text-sm font-semibold text-[#D8C09D]">{titleSi}</p>
                <h3 className="mt-1 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-10 flex justify-center" delay={0.1}>
          <a
            href={buildWhatsAppUrl("Hello Avon Paint & Hardware, I would like a quote.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            Get a quick quote <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
