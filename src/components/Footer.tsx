import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { CATEGORIES } from "@/data/catalog";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/lib/config";

export function Footer() {
  return (
    <footer className="relative bg-[#0A2463] text-[#F4F7FC] pt-14 pb-8">
      <span aria-hidden="true" className="rainbow-bar absolute inset-x-0 top-0 h-1" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="inline-block rounded-2xl bg-white px-4 py-3 shadow-lg shadow-black/20">
              <BrandLogo size="md" />
            </span>
            <p className="mt-4 text-sm text-white/75 leading-relaxed">
              Your neighbourhood destination in Delgoda for architectural paints, wood coatings, waterproofing solutions, painting tools, and hardware essentials.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl("Hello Paintzone.lk!")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-[#FFC20E] hover:bg-white/20"
              >
                WhatsApp
              </a>
              <a
                href={STORE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
              >
                Directions
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FFC20E] mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {CATEGORIES.slice(0, 8).map((c) => (
                <li key={c.slug}>
                  <Link href={`/products?category=${c.slug}`} className="hover:text-[#FFC20E]">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FFC20E] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link href="/products" className="hover:text-[#FFC20E]">All Products</Link></li>
              <li><Link href="/brands" className="hover:text-[#FFC20E]">Paint Brands</Link></li>
              <li><Link href="/colours" className="hover:text-[#FFC20E]">Colour Explorer</Link></li>
              <li><Link href="/offers" className="hover:text-[#FFC20E]">Special Offers</Link></li>
              <li><Link href="/about" className="hover:text-[#FFC20E]">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#FFC20E]">Visit Our Store</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FFC20E] mb-4">
              Store Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#FFC20E] shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#FFC20E] shrink-0" />
                <span>
                  <a href={`tel:${STORE_CONFIG.primaryPhoneTel}`} className="hover:text-[#FFC20E]">
                    {STORE_CONFIG.primaryPhone}
                  </a>{" "}
                  /{" "}
                  <a href={`tel:${STORE_CONFIG.secondaryPhoneTel}`} className="hover:text-[#FFC20E]">
                    {STORE_CONFIG.secondaryPhone}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#FFC20E] shrink-0" />
                <a href={`mailto:${STORE_CONFIG.email}`} className="hover:text-[#FFC20E] break-all">
                  {STORE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-[#FFC20E] shrink-0" />
                <a
                  href={buildWhatsAppUrl("Hello Paintzone.lk!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFC20E] hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.name}. Product availability and pricing are confirmed directly by our store.</p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href={STORE_CONFIG.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FFC20E] font-semibold hover:underline"
            >
              {STORE_CONFIG.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
