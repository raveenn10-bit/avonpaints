import React from "react";
import type { Metadata } from "next";
import { ColourExplorer } from "@/components/ColourExplorer";
import { ColourStudio } from "@/components/ColourStudio";
import { BrandColourCards } from "@/components/BrandColourCards";

export const metadata: Metadata = {
  title: "Paint Colour Cards: Dulux, Multilac & Nippon Shades",
  description:
    "Browse 600+ Dulux, Multilac and Nippon Paint colour card shades, preview wall colours and mix your own custom colour, then order it tinted on WhatsApp from Paintzone.lk, Delgoda.",
  alternates: { canonical: "/colours" },
};

export default function ColoursPage() {
  return (
    <div className="py-4">
      <ColourExplorer />
      <BrandColourCards />
      <ColourStudio />
    </div>
  );
}
