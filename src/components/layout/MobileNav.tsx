"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = {
  navItems: { href: string; label: string }[];
  common: Dictionary["common"];
};

export function MobileNav({ navItems, common }: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100 text-sky-600 transition hover:bg-sky-200 dark:bg-slate-800 dark:text-sky-400 dark:hover:bg-slate-700"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="sr-only">{open ? common.closeMenu : common.openMenu}</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          {open ? (
            <path
              d="M6 18L18 6M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}
        </svg>
      </button>
      {open ? (
        <nav
          id={id}
          className="absolute right-0 top-full z-40 mt-2 min-w-[16rem] rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95"
          aria-label="Navigation mobile"
        >
          <ul className="flex flex-col gap-0.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-sky-400"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
