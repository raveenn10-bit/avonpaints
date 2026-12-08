"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Clock,
  Navigation,
} from "lucide-react";
import { HeroShowcase } from "./HeroShowcase";
import { ProductCard } from "./ProductCard";
import { QuickViewModal } from "./QuickViewModal";
import { ColourExplorer } from "./ColourExplorer";
import { TrustStats } from "./TrustStats";
import { BrandMarquee } from "./BrandMarquee";
import { HowItWorks } from "./HowItWorks";
import { NutshellTiles, ServiceCards } from "./HomeNutshell";
import { ProductSpotlight } from "./ProductSpotlight";
import { Reveal, Stagger, StaggerItem } from "./motion/Reveal";
import { AnimatePresence, motion } from "motion/react";
import { BRANDS, CATEGORIES, type Product } from "@/data/catalog";
import { useLiveProducts } from "@/lib/live-catalog";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/lib/config";

export function HomeClient() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [arrivalCategory, setArrivalCategory] = useState<string>("all");

  const { products: PRODUCTS } = useLiveProducts();
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 12);
  const newArrivals = PRODUCTS.filter((p) =>
    arrivalCategory === "all" ? p.isNewArrival : p.isNewArrival && p.categorySlug === arrivalCategory
  );

  return (
    <>
      {/* Section 03: Cinematic Hero Slider */}
      <HeroShowcase />
      <TrustStats />
      <ProductSpotlight />

      {/* Section 04: Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="eyebrow">
              Curated Catalogue Demo
            </span>
            <h2 className="font-sinhala mt-2 text-2xl sm:text-3xl font-bold text-[#0F172A]">
              ජනප්‍රිය නිෂ්පාදන
            </h2>
            <p className="font-sinhala mt-1 text-sm text-[#0F172A]/75">
              ඔබේ නිවසට ගැළපෙන ගුණාත්මක නිෂ්පාදන තෝරාගන්න.
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0A2463] hover:text-[#C4160F]"
          >
            <span>View All Products</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Stagger className="grid grid-cols-2 gap-3.5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <StaggerItem key={product.id} className="h-full">
              <ProductCard product={product} onQuickView={setQuickViewProduct} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <ServiceCards />

      {/* Section 05: Shop by Category */}
      <section className="bg-white py-14 border-y border-[#0A2463]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="eyebrow">
                Browse Departments
              </span>
              <h2 className="section-title mt-2">
                Shop by Category
              </h2>
            </div>
            <Link href="/categories" className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#0A2463] hover:text-[#C4160F]">
              Explore All Categories →
            </Link>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORIES.slice(0, 8).map((cat) => (
              <StaggerItem key={cat.slug}>
              <Link
                href={`/products?category=${cat.slug}`}
                className="group relative block overflow-hidden rounded-[20px] bg-[#F4F7FC] aspect-[4/3] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061846]/85 via-[#061846]/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <p className="font-sinhala text-[11px] text-[#FFC20E]">{cat.nameSi}</p>
                  <h3 className="flex items-center gap-1.5 text-sm sm:text-base font-bold">
                    {cat.name}
                    <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  </h3>
                </div>
              </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Section 06: Shop by Brand */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-8">
          <span className="eyebrow justify-center">
            Trusted Paint &amp; Coating Names
          </span>
          <h2 className="section-title mt-2">
            Shop by Brand
          </h2>
          <p className="mt-2 text-sm text-[#0F172A]/70">
            Explore leading paint and coating brands stocked at our Delgoda store.
          </p>
        </Reveal>

        <div className="mb-8">
          <BrandMarquee />
        </div>

        <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <StaggerItem key={brand.id} className="h-full">
            <Link
              href={`/products?brand=${encodeURIComponent(brand.name)}`}
              className="group flex h-full flex-col items-center justify-center rounded-[20px] bg-white border border-[#0A2463]/10 p-5 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#FFC20E] transition-all duration-300"
            >
              <div className="relative mb-3 flex h-16 w-28 items-center justify-center overflow-hidden rounded-xl bg-white">
                {brand.logo ? (
                  <Image src={brand.logo} alt={brand.name} fill sizes="112px" className="object-contain transition-transform duration-300 group-hover:scale-110" />
                ) : (
                  <span
                    className="flex h-14 min-w-14 items-center justify-center rounded-2xl px-3 text-lg font-black text-white transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: brand.accent }}
                  >
                    {brand.name.split(/\s+/).map((word) => word[0]).join("").slice(0, 3)}
                  </span>
                )}
              </div>
              <span className="text-sm font-bold text-[#0F172A] group-hover:text-[#0A2463]">
                {brand.name}
              </span>
              <span className="mt-1 text-[11px] text-[#0F172A]/60 line-clamp-2">
                {brand.tagline}
              </span>
            </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Section 07: Interactive Colour Explorer */}
      <ColourExplorer />

      <NutshellTiles />

      {/* Section 08: Promotional Banners */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <Stagger className="grid gap-5 lg:grid-cols-3">
          {[
            {
              img: "/images/promo-interior.webp",
              titleSi: "අභ්‍යන්තර අලංකරණ තීන්ත",
              titleEn: "Premium Interior Collection",
              href: "/products?category=interior-paints",
            },
            {
              img: "/images/promo-exterior.webp",
              titleSi: "බාහිර බිත්ති සහ කාලගුණ ආරක්ෂාව",
              titleEn: "Exterior & Weather Protection",
              href: "/products?category=exterior-paints",
            },
            {
              img: "/images/promo-wood-tools.webp",
              titleSi: "ලී ආලේපන සහ පින්තාරු උපාංග",
              titleEn: "Wood Coatings & Tools",
              href: "/products?category=wood-coatings",
            },
          ].map((promo) => (
            <StaggerItem key={promo.titleEn}>
            <Link
              href={promo.href}
              className="group relative block overflow-hidden rounded-[24px] aspect-[16/9] bg-[#0A2463] shadow-md transition-shadow duration-300 hover:shadow-2xl"
            >
              <Image
                src={promo.img}
                alt={promo.titleEn}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061846]/85 via-[#061846]/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="font-sinhala text-xs text-[#FFC20E]">{promo.titleSi}</p>
                <h3 className="font-display text-xl font-bold">{promo.titleEn}</h3>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#FFC20E] opacity-80 transition-all duration-300 group-hover:gap-2 group-hover:opacity-100">
                  Shop now <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <HowItWorks />

      {/* Section 09: New Arrivals with Working Category Filters */}
      <section className="bg-white py-14 border-y border-[#0A2463]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow">
                Fresh In Stock (Demo)
              </span>
              <h2 className="section-title mt-2">
                New Arrivals
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[{ slug: "all", name: "All" }, ...CATEGORIES.slice(0, 5)].map((c) => {
                const on = arrivalCategory === c.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => setArrivalCategory(c.slug)}
                    aria-pressed={on}
                    className={`relative min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      on ? "text-white" : "bg-[#F4F7FC] text-[#0F172A] hover:bg-[#FFC20E]/30"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="arrival-pill"
                        className="absolute inset-0 rounded-full bg-[#0A2463]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-2 gap-3.5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {newArrivals.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <ProductCard product={product} onQuickView={setQuickViewProduct} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {newArrivals.length === 0 && (
            <p className="py-10 text-center text-sm text-[#0F172A]/60">No new arrivals in this category yet.</p>
          )}
        </div>
      </section>

      {/* Section 10: About Paintzone.lk */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] shadow-md">
              <Image
                src="/images/storefront-enhanced.webp"
                alt="Paintzone.lk Delgoda storefront visual concept"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
              <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-medium text-white">
                Enhanced Storefront Concept
              </span>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] shadow-md mt-6">
              <Image
                src="/images/showroom-interior.webp"
                alt="Paintzone.lk interior showroom visual concept"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
              <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-medium text-white">
                Interior Visual Concept
              </span>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <span className="eyebrow">
              About Paintzone.lk
            </span>
            <h2 className="font-sinhala mt-3 text-2xl sm:text-3xl font-bold text-[#0F172A] leading-snug">
              ඔබේ නිවසේ වර්ණවත් වෙනසට අපිත් එක්ක එක්වන්න.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#0F172A]/75 leading-relaxed">
              Located on New Kandy Road in Delgoda, Paintzone.lk brings together trusted architectural paint brands, surface preparation materials, and everyday hardware essentials in one accessible neighbourhood store.
            </p>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3 text-sm text-[#0F172A]">
              {[
                "Quality interior & exterior paint products",
                "Multiple trusted Sri Lankan & international brands",
                "Essential tools & hardware accessories",
                "Friendly product selection assistance",
                "Convenient WhatsApp inquiries & quotes",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0A2463] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="btn-primary"
              >
                Learn More About Us
              </Link>
              <a
                href={buildWhatsAppUrl("Hello Paintzone.lk, I need help choosing paint.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#0A2463]/25 bg-white px-6 py-3 text-sm font-semibold text-[#0A2463] hover:bg-[#F4F7FC]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Advice</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 11: Visit Our Store */}
      <section className="bg-white py-14 border-t border-[#0A2463]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-stretch">
            <Reveal className="lg:col-span-5 flex flex-col justify-between rounded-[24px] bg-[#F4F7FC] p-6 sm:p-8 border border-[#0A2463]/10">
              <div>
                <span className="eyebrow">
                  Visit Our Store
                </span>
                <h2 className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[#0F172A]">
                  {STORE_CONFIG.name}
                </h2>
                <div className="mt-5 space-y-4 text-sm text-[#0F172A]/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#0A2463] shrink-0 mt-0.5" />
                    <span>{STORE_CONFIG.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-[#0A2463] shrink-0" />
                    <span>
                      <a href={`tel:${STORE_CONFIG.primaryPhoneTel}`} className="font-semibold hover:underline">
                        {STORE_CONFIG.primaryPhone}
                      </a>{" "}
                      /{" "}
                      <a href={`tel:${STORE_CONFIG.secondaryPhoneTel}`} className="font-semibold hover:underline">
                        {STORE_CONFIG.secondaryPhone}
                      </a>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-[#0A2463] shrink-0" />
                    <a href={`mailto:${STORE_CONFIG.email}`} className="hover:underline break-all">
                      {STORE_CONFIG.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#0A2463] shrink-0 mt-0.5" />
                    <span>{STORE_CONFIG.verifiedHoursNote}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={STORE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Navigation className="h-4 w-4 text-[#FFC20E]" />
                  <span>Google Maps Directions</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 overflow-hidden rounded-[24px] border border-[#0A2463]/10 min-h-[320px] shadow-sm">
              <iframe
                title="Paintzone.lk Delgoda Google Map"
                src={STORE_CONFIG.googleMapsEmbedUrl}
                className="h-full w-full min-h-[320px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
}
