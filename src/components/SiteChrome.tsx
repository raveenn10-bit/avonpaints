"use client";

import { usePathname } from "next/navigation";

/** Hides the public website header/footer on the Admin and POS screens. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const p = usePathname();
  if (p.startsWith("/admin") || p.startsWith("/pos")) return null;
  return <>{children}</>;
}
