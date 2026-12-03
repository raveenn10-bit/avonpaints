import React from "react";
import type { Metadata } from "next";
import { ColourExplorer } from "@/components/ColourExplorer";
import { ColourStudio } from "@/components/ColourStudio";
import { BrandColourCards } from "@/components/BrandColourCards";

export const metadata: Metadata = {
  title: "Colour Explorer & Custom Colour Studio | Paintzone.lk",
  description:
    "Browse 400+ Dulux and Multilac colour card shades, preview wall colours and mix your own custom paint colour from our palettes, then order it on WhatsApp from Paintzone.lk, Delgoda.",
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
