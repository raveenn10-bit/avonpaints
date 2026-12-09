import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paint Prices in Sri Lanka 2026: Dulux, Multilac, Nippon & More",
  description: "Latest paint prices in Sri Lanka with MRP and discounted prices: emulsion, weather shield, enamel, waterproofing, roofing paint, primers and wall fillers. Paintzone.lk, Delgoda.",
  alternates: { canonical: "/products" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
