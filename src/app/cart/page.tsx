"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, MessageCircle } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, getWhatsAppOrderUrl } = useCart();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">Shopping Cart</h1>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-semibold text-[#C4160F] hover:underline"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-[24px] bg-white p-12 text-center border border-[#0A2463]/10">
          <p className="text-lg font-bold">Your inquiry cart is empty</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-full bg-[#0A2463] px-6 py-3 text-sm font-semibold text-white"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.key}
              className="flex items-center gap-4 rounded-[20px] bg-white p-4 border border-[#0A2463]/10"
            >
              <div className="relative h-20 w-20 rounded-xl overflow-hidden bg-[#F4F7FC] shrink-0">
                <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                  {item.slug === "custom-colour" && (
                    <span className="absolute inset-0" style={{ backgroundColor: item.colorHex }} aria-hidden="true" />
                  )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold uppercase text-[#0A2463]">{item.brand}</p>
                <p className="font-bold text-[#0F172A] truncate">{item.name}</p>
                <p className="line-clamp-2 text-xs text-[#0F172A]/65">
                  Size: {item.size} · Colour: {item.colorName}
                </p>
              </div>
              <div className="flex items-center rounded-xl border border-[#0A2463]/15">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.key, -1)}
                  className="px-3 py-1 font-bold"
                >
                  -
                </button>
                <span className="px-2 text-sm font-semibold">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.key, 1)}
                  className="px-3 py-1 font-bold"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.key)}
                className="p-2 text-[#C4160F]"
                aria-label="Remove item"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          ))}

          <div className="pt-4 flex justify-end">
            <a
              href={getWhatsAppOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A2463] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#061846]"
            >
              <MessageCircle className="h-4 w-4 text-[#FFC20E]" />
              <span>Send Complete Order Inquiry via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
