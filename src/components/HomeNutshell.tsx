"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Palette, Droplets, TreePine, PaintBucket, Wrench, MessageCircle, Blend, Store } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";
import { buildWhatsAppUrl } from "@/lib/config";

const TILES = [
  { href: "/colours#colour-cards", label: "Colour Cards", sub: "Dulux, Multilac & Nippon shades", icon: Palette, tone: "from-[#E1251B] to-[#FF8A00]" },
  { href: "/products?category=waterproofing-paints", label: "Waterproofing", sub: "Walls, roofs & damp areas", icon: Droplets, tone: "from-[#0A7CFF] to-[#0A2463]" },
  { href: "/products?category=water-based-wood-coatings", label: "Wood Care", sub: "Stains, topcoats & PU", icon: TreePine, tone: "from-[#8B5A2B] to-[#C4160F]" },
  { href: "/products?category=weather-shield-paints", label: "Exterior Protection", sub: "Weathershield range", icon: PaintBucket, tone: "from-[#22A447] to-[#0A7CFF]" },
  { href: "/products?category=others", label: "Tools & Accessories", sub: "Brushes, rollers & more", icon: Wrench, tone: "from-[#FFC20E] to-[#FF8A00]" },
];

export function NutshellTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal className="mb-8 text-center">
        <span className="eyebrow justify-center">Everything, in a nutshell</span>
        <h2 className="section-title mt-2">Find what your project needs</h2>
      </Reveal>
      <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5">
        {TILES.map(({ href, label, sub, icon: Icon, tone }) => (
          <StaggerItem key={label} className="h-full">
            <Link
              href={href}
              className={`group relative flex h-full min-h-[150px] flex-col justify-between overflow-hidden rounded-[22px] bg-gradient-to-br ${tone} p-5 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >
              <span aria-hidden="true" className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/15 transition-transform duration-500 group-hover:scale-150" />
              <Icon className="relative h-7 w-7" aria-hidden="true" />
              <span className="relative">
                <span className="flex items-center gap-1 font-display text-lg font-bold leading-tight">
                  {label}
                  <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="mt-0.5 block text-xs text-white/85">{sub}</span>
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

const SERVICES = [
  {
    icon: MessageCircle,
    title: "WhatsApp Paint Advice",
    text: "Send a photo of your wall or project and get product and quantity suggestions from our team.",
    cta: "Chat with us",
    href: buildWhatsAppUrl("Hello Paintzone.lk, I need advice for my painting project."),
    external: true,
  },
  {
    icon: Blend,
    title: "Colour Studio",
    text: "Browse official colour cards or mix your own shade online, then send it to us for tinting.",
    cta: "Create a colour",
    href: "/colours#colour-studio",
  },
  {
    icon: Store,
    title: "Visit Our Store",
    text: "See paints, tools and hardware in person at our Delgoda store on New Kandy Road.",
    cta: "Get directions",
    href: "/contact",
  },
];

export function ServiceCards() {
  return (
    <section className="bg-white py-14 border-y border-[#0A2463]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8">
          <span className="eyebrow">How we help</span>
          <h2 className="section-title mt-2">Services for home owners & painters</h2>
        </Reveal>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, text, cta, href, external }) => (
            <StaggerItem key={title} className="h-full">
              <div className="group flex h-full flex-col rounded-[24px] border border-[#0A2463]/10 bg-[#F4F7FC] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl">
                <span className="relative flex h-20 w-20 items-center justify-center">
                  <span aria-hidden="true" className="absolute inset-0 rounded-[28px] bg-[#FFC20E]/40 rotate-6 transition-transform duration-300 group-hover:rotate-12" />
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-[22px] bg-[#0A2463] text-white shadow-lg">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-[#0A2463]">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#0F172A]/70">{text}</p>
                {external ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[44px] items-center gap-1 text-sm font-bold text-[#C4160F] hover:gap-2 transition-all">
                    {cta} <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link href={href} className="mt-4 inline-flex min-h-[44px] items-center gap-1 text-sm font-bold text-[#C4160F] hover:gap-2 transition-all">
                    {cta} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
