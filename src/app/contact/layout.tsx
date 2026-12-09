import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Location: Paint Shop in Delgoda",
  description: "Visit Paintzone.lk at 338/C New Kandy Road, Delgoda. Call or WhatsApp 077 958 8885 for paint prices, colour tinting and orders.",
  alternates: { canonical: "/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
