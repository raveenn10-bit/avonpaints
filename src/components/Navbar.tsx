"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, ShoppingBag, MessageCircle, Menu, X, ChevronDown } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";

const MENU_GROUPS = [
  { title: "Decorative Paints", slugs: ["emulsion-paints", "weather-shield-paints", "enamel-paints", "roofing-paints", "floor-paints", "gold-paints"] },
  { title: "Wood Care", slugs: ["water-based-wood-coatings", "pu-varnish", "sanding-sealers"] },
  { title: "Waterproofing", slugs: ["waterproofing-paints", "waterproofing-2k"] },
  { title: "Primers & Wall Prep", slugs: ["primers", "wall-fillers"] },
  { title: "Specialty & Tools", slugs: ["automotive-paints", "marine-paints", "paint-brushes", "others"] },
];

const CAT_COUNTS = Object.fromEntries(CATEGORIES.map((c) => [c.slug, PRODUCTS.filter((p) => p.categorySlug === c.slug).length]));
import { BrandLogo } from "./BrandLogo";
import { SearchSuggest } from "./SearchSuggest";
import { useCart } from "@/lib/cart-context";
import { buildWhatsAppUrl } from "@/lib/config";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/brands", label: "Brands" },
  { href: "/colours", label: "Colours" },
  { href: "/offers", label: "Special Offers" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const { totalCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(`/products?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header
      className={`sticky top-0 z-40 text-[#0A2463] transition-all duration-300 ${
        scrolled ? "bg-white/90 shadow-lg shadow-[#0A2463]/10 backdrop-blur-xl" : "bg-white shadow-sm"
      }`}
    >
      <div className={`mx-auto flex max-w-7xl transition-[height] duration-300 ${scrolled ? "h-16" : "h-[72px]"} items-center justify-between gap-4 px-4 sm:px-6 lg:px-8`}>
        <Link href="/" className="shrink-0" aria-label="Paintzone.lk Home">
          <BrandLogo priority size={scrolled ? "sm" : "md"} />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            if (link.href === "/products") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setCatOpen(true)}
                  onMouseLeave={() => setCatOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={catOpen}
                    aria-haspopup="true"
                    onClick={() => setCatOpen((v) => !v)}
                    className={`relative inline-flex items-center gap-1 rounded-full px-3 py-2 whitespace-nowrap transition-colors ${
                      active ? "text-[#0A2463] font-semibold" : "text-[#0F172A]/70 hover:text-[#0A2463]"
                    }`}
                  >
                    {active && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-[#FFC20E]/30" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    {link.label}
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${catOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {catOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className={`fixed inset-x-0 z-50 px-4 pt-2 ${scrolled ? "top-16" : "top-[72px]"}`}
                      >
                        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-[#0A2463]/10 bg-white shadow-2xl shadow-[#0A2463]/15 lg:grid-cols-[1fr_260px]">
                          <div className="grid grid-cols-3 gap-x-6 gap-y-5 p-6 xl:grid-cols-5">
                            {MENU_GROUPS.map((g) => (
                              <div key={g.title}>
                                <p className="mb-2 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#C4160F]">
                                  <span className="rainbow-bar inline-block h-[3px] w-4 rounded-full" />
                                  {g.title}
                                </p>
                                <ul className="space-y-0.5">
                                  {g.slugs.map((slug) => {
                                    const c = CATEGORIES.find((x) => x.slug === slug);
                                    if (!c) return null;
                                    return (
                                      <li key={slug}>
                                        <Link
                                          href={`/products?category=${slug}`}
                                          onClick={() => setCatOpen(false)}
                                          className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-[#0F172A]/75 transition-colors hover:bg-[#FFC20E]/20 hover:text-[#0A2463]"
                                        >
                                          <span>{c.name}</span>
                                          {CAT_COUNTS[slug] > 0 && <span className="text-[11px] font-bold text-[#0A2463]/50">{CAT_COUNTS[slug]}</span>}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            ))}
                          </div>
                          <div className="relative flex flex-col justify-between overflow-hidden bg-[#0A2463] p-6 text-white">
                            <span aria-hidden="true" className="rainbow-bar absolute inset-x-0 top-0 h-1" />
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFC20E]">Colours</p>
                              <p className="mt-2 font-display text-xl font-bold leading-snug">Find your perfect shade</p>
                              <p className="mt-1 text-xs text-white/70">400+ official card colours and a custom colour studio.</p>
                            </div>
                            <div className="mt-5 flex flex-col gap-2">
                              <Link href="/colours" onClick={() => setCatOpen(false)} className="rounded-full bg-[#FFC20E] px-4 py-2.5 text-center text-sm font-bold text-[#0A2463] hover:bg-[#F5B400]">
                                Explore colours
                              </Link>
                              <Link href="/products" onClick={() => setCatOpen(false)} className="rounded-full border border-white/25 px-4 py-2.5 text-center text-sm font-semibold hover:bg-white/10">
                                Shop all products
                              </Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-3 py-2 whitespace-nowrap transition-colors ${
                  active ? "text-[#0A2463] font-semibold" : "text-[#0F172A]/70 hover:text-[#0A2463]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-[#FFC20E]/30"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search products"
            aria-expanded={searchOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0A2463]/5 hover:bg-[#0A2463]/10 transition-colors"
          >
            <Search className="h-[18px] w-[18px] text-[#0A2463]" />
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open shopping cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#0A2463]/5 hover:bg-[#0A2463]/10 transition-colors"
          >
            <ShoppingBag className="h-[18px] w-[18px] text-[#0A2463]" />
            {totalCount > 0 && (
              <motion.span
                key={totalCount}
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
                className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E1251B] px-1 text-[11px] font-bold text-white ring-2 ring-white">
                {totalCount}
              </motion.span>
            )}
          </button>

          <a
            href={buildWhatsAppUrl("Hello Paintzone.lk, I would like a product quote.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0A2463] px-5 py-2 text-xs font-bold text-white shadow-md shadow-[#0A2463]/20 hover:bg-[#061846] transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Inquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full bg-[#0A2463] text-white hover:bg-[#061846]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-40 border-t border-[#0A2463]/10 bg-[#F4F7FC]"
        >
        <div className="px-4 py-3">
          <form onSubmit={handleSearch} className="mx-auto flex max-w-2xl gap-2">
            <div className="relative w-full">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              aria-label="Search products"
              placeholder="Search Dulux, Multilac, wall filler, brushes, waterproofing..."
              className="w-full rounded-xl border border-[#0A2463]/15 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#0F172A]/45 focus:outline-none focus:ring-2 focus:ring-[#FFC20E]"
              autoFocus
            />
            <SearchSuggest query={query} open onPick={() => { setSearchOpen(false); setQuery(""); }} />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#FFC20E] px-5 py-2.5 text-sm font-semibold text-[#0A2463] hover:bg-[#F5B400]"
            >
              Search
            </button>
          </form>
        </div>
        </motion.div>
      )}
      </AnimatePresence>

      {mounted &&
        createPortal(
      <AnimatePresence>
      {mobileOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden flex" role="dialog" aria-modal="true" aria-label="Menu">
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="relative z-10 flex w-80 max-w-[85vw] flex-col overflow-y-auto bg-white p-6 text-[#0A2463] shadow-2xl"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <span aria-hidden="true" className="rainbow-bar absolute inset-x-0 top-0 h-1" />
            <div className="flex items-center justify-between pb-5 border-b border-[#0A2463]/10">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0A2463]/5 hover:bg-[#0A2463]/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-3">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.04, duration: 0.3 }}
                >
                  {link.href === "/products" ? (
                    <div>
                      <button
                        type="button"
                        aria-expanded={mobileCatOpen}
                        onClick={() => setMobileCatOpen((v) => !v)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-base font-semibold hover:bg-[#FFC20E]/20 ${
                          isActive(link.href) ? "bg-[#FFC20E]/30 text-[#0A2463]" : "text-[#0F172A]/80"
                        }`}
                      >
                        {link.label}
                        <ChevronDown className={`h-5 w-5 transition-transform ${mobileCatOpen ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileCatOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-3 mt-1 flex flex-col border-l-2 border-[#FFC20E] pl-2">
                              <Link href="/products" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-bold text-[#0A2463] hover:bg-[#FFC20E]/20">
                                All products
                              </Link>
                              {CATEGORIES.map((c) => (
                                <Link
                                  key={c.slug}
                                  href={`/products?category=${c.slug}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#0F172A]/75 hover:bg-[#FFC20E]/20"
                                >
                                  {c.name}
                                  {CAT_COUNTS[c.slug] > 0 && <span className="text-[11px] font-bold text-[#0A2463]/60">{CAT_COUNTS[c.slug]}</span>}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block rounded-xl px-3 py-2.5 text-base font-semibold hover:bg-[#FFC20E]/20 ${
                      isActive(link.href) ? "bg-[#FFC20E]/30 text-[#0A2463]" : "text-[#0F172A]/80"
                    }`}
                  >
                    {link.label}
                  </Link>
                  )}
                </motion.div>
              ))}
              <Link
                href="/categories"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-semibold text-[#0F172A]/80 hover:bg-[#FFC20E]/20"
              >
                Categories
              </Link>
              <Link
                href="/cart"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-semibold text-[#0F172A]/80 hover:bg-[#FFC20E]/20"
              >
                Shopping Cart ({totalCount})
              </Link>
            </nav>
            <div className="mt-auto pt-6 border-t border-[#0A2463]/10">
              <a
                href={buildWhatsAppUrl("Hello Paintzone.lk, I need assistance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
      </AnimatePresence>,
          document.body
        )}
      <span aria-hidden="true" className="rainbow-bar absolute inset-x-0 bottom-0 h-[3px]" />
    </header>
  );
}
