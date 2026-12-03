import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { CATEGORIES } from "@/data/catalog";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/lib/config";

export function Footer() {
  return (
    <footer className="bg-[#15343D] text-[#FAF8F4] pt-14 pb-8 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo />
            <p className="mt-4 text-sm text-white/75 leading-relaxed">
              Your neighbourhood destination in Delgoda for architectural paints, wood coatings, waterproofing solutions, painting tools, and hardware essentials.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl("Hello Avon Paint & Hardware!")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-[#D8C09D] hover:bg-white/20"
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
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D8C09D] mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products?category=${c.slug}`} className="hover:text-[#D8C09D]">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D8C09D] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link href="/products" className="hover:text-[#D8C09D]">All Products</Link></li>
              <li><Link href="/brands" className="hover:text-[#D8C09D]">Paint Brands</Link></li>
              <li><Link href="/colours" className="hover:text-[#D8C09D]">Colour Explorer</Link></li>
              <li><Link href="/offers" className="hover:text-[#D8C09D]">Special Offers</Link></li>
              <li><Link href="/about" className="hover:text-[#D8C09D]">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#D8C09D]">Visit Our Store</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D8C09D] mb-4">
              Store Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#D8C09D] shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#D8C09D] shrink-0" />
                <span>
                  <a href={`tel:${STORE_CONFIG.primaryPhoneTel}`} className="hover:text-[#D8C09D]">
                    {STORE_CONFIG.primaryPhone}
                  </a>{" "}
                  /{" "}
                  <a href={`tel:${STORE_CONFIG.secondaryPhoneTel}`} className="hover:text-[#D8C09D]">
                    {STORE_CONFIG.secondaryPhone}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#D8C09D] shrink-0" />
                <a href={`mailto:${STORE_CONFIG.email}`} className="hover:text-[#D8C09D] break-all">
                  {STORE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-[#D8C09D] shrink-0" />
                <a
                  href={buildWhatsAppUrl("Hello Avon Paint & Hardware!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D8C09D] hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.name}. Demo website — product listings &amp; pricing subject to in-store confirmation.</p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href={STORE_CONFIG.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D8C09D] font-semibold hover:underline"
            >
              {STORE_CONFIG.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
