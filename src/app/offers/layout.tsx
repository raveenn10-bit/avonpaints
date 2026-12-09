import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paint Offers & Discounts in Sri Lanka",
  description: "Up to 50% off MRP on Dulux, Multilac, Nippon, Thames and WAPP paints at Paintzone.lk, Delgoda. Order on WhatsApp.",
  alternates: { canonical: "/offers" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
