import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Paintzone.lk (Avon Paint & Hardware, Delgoda)",
  description: "Paintzone.lk, formerly Avon Paint & Hardware, is a paint and hardware shop on New Kandy Road, Delgoda serving homes, painters and contractors.",
  alternates: { canonical: "/about" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
