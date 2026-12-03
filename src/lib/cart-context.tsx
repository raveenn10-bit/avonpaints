"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { buildWhatsAppUrl } from "./config";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  size: string;
  colorName: string;
  colorHex: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, "key">) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  getWhatsAppOrderUrl: () => string;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "paintzone_cart_v1";
const LEGACY_STORAGE_KEYS = ["painzone_cart_v1", "avon_paint_hardware_cart_v1"];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_KEY) ??
        LEGACY_STORAGE_KEYS.map((key) => localStorage.getItem(key)).find(Boolean);
      if (saved) {
        setItems(JSON.parse(saved));
        localStorage.setItem(STORAGE_KEY, saved);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const addItem = (incoming: Omit<CartItem, "key">) => {
    const key = `${incoming.productId}__${incoming.size}__${incoming.colorName}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + incoming.quantity } : i));
      }
      return [...prev, { ...incoming, key }];
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setItems([]);

  const getWhatsAppOrderUrl = () => {
    if (items.length === 0) {
      return buildWhatsAppUrl("Hello Paintzone.lk, I would like to inquire about your paint and hardware products.");
    }
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.brand} ${item.name}
   Size: ${item.size} | Colour: ${item.colorName} | Qty: ${item.quantity}`
    );
    const msg = `Hello Paintzone.lk (Delgoda),
I would like to request availability and pricing for the following items:

${lines.join("\n\n")}

Please share pricing and pickup/delivery details.`;
    return buildWhatsAppUrl(msg);
  };

  const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        getWhatsAppOrderUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
