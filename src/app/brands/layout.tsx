import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paint Brands: Dulux, Multilac, Nippon Paint, Asian Paints Causeway",
  description: "Authorised paint brands at Paintzone.lk, Delgoda: Dulux, Multilac, Nippon Paint, Asian Paints Causeway, WAPP, Thames, SF and more.",
  alternates: { canonical: "/brands" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
