"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Trash2, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, getWhatsAppOrderUrl } =
    useCart();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={closeDrawer} />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F4F7FC] shadow-2xl">
        <div className="flex items-center justify-between bg-[#0A2463] px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#FFC20E]" />
            <h2 className="text-base font-bold">Inquiry Cart ({items.length})</h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="rounded-full p-1.5 hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-12 w-12 text-[#0A7CFF] mb-3" />
              <p className="text-base font-bold text-[#0F172A]">Your inquiry cart is empty</p>
              <p className="mt-1 text-sm text-[#0F172A]/60">
                Add paints, tools, or hardware to send a quick order inquiry via WhatsApp.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-3 rounded-2xl bg-white p-3 border border-[#0A2463]/10 shadow-sm"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F4F7FC]">
                  <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                  {item.slug === "custom-colour" && (
                    <span className="absolute inset-0" style={{ backgroundColor: item.colorHex }} aria-hidden="true" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold uppercase text-[#0A2463]">{item.brand}</p>
                  <p className="text-sm font-bold text-[#0F172A] truncate">{item.name}</p>
                  <p className="line-clamp-2 text-xs text-[#0F172A]/65 mt-0.5">
                    {item.size} · {item.colorName}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-[#0A2463]/15">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        className="px-2.5 py-0.5 text-xs font-bold"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        className="px-2.5 py-0.5 text-xs font-bold"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label="Remove item"
                      className="text-[#C4160F] hover:text-red-700 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#0A2463]/10 bg-white p-5 space-y-2.5">
          <a
            href={getWhatsAppOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0A2463] py-3 text-sm font-semibold text-white hover:bg-[#061846]"
          >
            <MessageCircle className="h-4 w-4 text-[#FFC20E]" />
            <span>Send Order Inquiry via WhatsApp</span>
          </a>
          <Link
            href="/cart"
            onClick={closeDrawer}
            className="block w-full text-center text-xs font-semibold text-[#0A2463] hover:underline py-1"
          >
            View Full Cart Page
          </Link>
        </div>
      </aside>
    </div>
  );
}
