"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Profile } from "@prisma/client";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { MobileNav } from "@/components/layout/MobileNav";
import { PublicHeaderToolbar } from "@/components/layout/PublicHeaderToolbar";

function brandInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "P";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

type Props = {
  profile: Profile | null;
  locale: Locale;
  common: Dictionary["common"];
  navItems: { href: string; label: string }[];
};

export function HeaderBar({ profile, locale, common, navItems }: Props) {
  const brand = profile?.name?.trim() || "Portfolio";
  const initials = brandInitials(brand);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/80 shadow-lg backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/80"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-4 md:gap-4">
        <Link href="/" className="shrink-0 text-2xl font-bold tracking-tight text-sky-600 dark:text-sky-400">
          {initials}
        </Link>
        <nav className="hidden flex-wrap items-center gap-8 lg:flex" aria-label="Navigation principale">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-medium text-slate-700 transition-colors hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <PublicHeaderToolbar locale={locale} common={common} />
          <MobileNav navItems={navItems} common={common} />
        </div>
      </div>
    </header>
  );
}
