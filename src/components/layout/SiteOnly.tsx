"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Renders the public-site chrome (nav, footer, preloader) everywhere except /admin. */
export function SiteOnly({ children }: { children: ReactNode }) {
  return usePathname()?.startsWith("/admin") ? null : <>{children}</>;
}
