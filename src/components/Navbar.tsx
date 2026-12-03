"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, ShoppingBag, MessageCircle, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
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
      className={`sticky top-0 z-40 text-white border-b border-white/10 transition-all duration-300 ${
        scrolled ? "bg-[#0E252C]/85 shadow-lg shadow-black/10 backdrop-blur-xl" : "bg-[#15343D] shadow-md"
      }`}
    >
      <div className={`mx-auto flex max-w-7xl transition-[height] duration-300 ${scrolled ? "h-14" : "h-16"} items-center justify-between gap-4 px-4 sm:px-6 lg:px-8`}>
        <Link href="/" className="shrink-0" aria-label="Avon Paint & Hardware Home">
          <BrandLogo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-3 py-2 whitespace-nowrap transition-colors ${
                  active ? "text-[#D8C09D]" : "text-white/85 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-white/10"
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
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <Search className="h-4 w-4 text-[#D8C09D]" />
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ShoppingBag className="h-4 w-4 text-[#D8C09D]" />
            {totalCount > 0 && (
              <motion.span
                key={totalCount}
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
                className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D8C09D] px-1 text-[11px] font-bold text-[#15343D]">
                {totalCount}
              </motion.span>
            )}
          </button>

          <a
            href={buildWhatsAppUrl("Hello Avon Paint & Hardware, I would like a product quote.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#D8C09D] px-4 py-2 text-xs font-semibold text-[#15343D] hover:bg-[#C4A77D] transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Inquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden border-t border-white/10 bg-[#0E252C]"
        >
        <div className="px-4 py-3">
          <form onSubmit={handleSearch} className="mx-auto flex max-w-2xl gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
              placeholder="Search Dulux, Multilac, wall filler, brushes, waterproofing..."
              className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#D8C09D]"
              autoFocus
            />
            <button
              type="submit"
              className="rounded-xl bg-[#D8C09D] px-5 py-2.5 text-sm font-semibold text-[#15343D] hover:bg-[#C4A77D]"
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
            className="relative z-10 flex w-80 max-w-[85vw] flex-col bg-[#15343D] p-6 text-white shadow-2xl"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <BrandLogo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10"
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
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block rounded-xl px-3 py-2.5 text-base font-medium hover:bg-white/10 hover:text-[#D8C09D] ${
                      isActive(link.href) ? "bg-white/10 text-[#D8C09D]" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/categories"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium hover:bg-white/10 hover:text-[#D8C09D]"
              >
                Categories
              </Link>
              <Link
                href="/cart"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium hover:bg-white/10 hover:text-[#D8C09D]"
              >
                Shopping Cart ({totalCount})
              </Link>
            </nav>
            <div className="mt-auto pt-6 border-t border-white/10">
              <a
                href={buildWhatsAppUrl("Hello Avon Paint & Hardware, I need assistance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D8C09D] py-3 text-sm font-semibold text-[#15343D]"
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
    </header>
  );
}
