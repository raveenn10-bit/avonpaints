import type { Product } from "@/data/catalog";

export type PaintMode = "white" | "colours";

/** Brands with a full colour card on /colours. */
export function cardBrand(p: Product): "Dulux" | "Multilac" | "Nippon Paint" | "WAPP" | null {
  if (p.brand === "Dulux" && p.colors.length > 1) return "Dulux";
  if (p.brand === "Multilac" && p.colors.length > 1) return "Multilac";
  if (p.brand === "Nippon Paint" && p.colors.length > 1) return "Nippon Paint";
  if (p.brand === "WAPP" && p.colors.length > 1) return "WAPP";
  return null;
}

/** Brilliant White base (white price). Tinted shades like "Cream White" or "Lily White" use the colours price. */
export const isWhite = (name?: string) => !!name && /brilliant white/i.test(name);

/** Does this product come in both Brilliant White and colours? */
export function hasColourOption(p: Product): boolean {
  if (p.prices) return Object.values(p.prices).some((v) => v.colours);
  return p.colors.some((c) => !isWhite(c.name) && c.name !== "Standard");
}

export function hasWhiteOption(p: Product): boolean {
  if (p.prices) return Object.values(p.prices).some((v) => v.white);
  return p.colors.some((c) => isWhite(c.name));
}

/**
 * Pack sizes for Brilliant White vs colours. Colours are tinted in 1L/4L/10L only,
 * so 20L is Brilliant White only unless a colour price is known for it.
 */
export function sizesFor(p: Product, mode: PaintMode): string[] {
  if (p.prices) {
    const key = mode === "white" ? "white" : "colours";
    const list = p.sizes.filter((s) => p.prices?.[s]?.[key]);
    if (list.length) return list;
  }
  if (mode === "colours") return p.sizes.filter((s) => s !== "20L");
  return p.sizes;
}
