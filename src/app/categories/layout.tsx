import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paint Categories: Emulsion, Enamel, Waterproofing, Roofing",
  description: "Browse paints by category at Paintzone.lk: emulsion, weather shield, enamel, waterproofing, roofing paints, primers, wall fillers and wood coatings.",
  alternates: { canonical: "/categories" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
