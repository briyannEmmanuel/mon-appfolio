"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setLocaleCookie } from "@/app/actions/set-locale";
import type { Locale } from "@/i18n/dictionaries";

type Props = {
  locale: Locale;
  ariaLabel: string;
};

export function LanguageSelect({ locale, ariaLabel }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function onChange(next: Locale) {
    if (next === locale) return;
    startTransition(async () => {
      await setLocaleCookie(next);
      router.refresh();
    });
  }

  return (
    <div className="relative">
      <label htmlFor="site-locale" className="sr-only">
        {ariaLabel}
      </label>
      <select
        id="site-locale"
        value={locale}
        disabled={pending}
        onChange={(e) => onChange(e.target.value as Locale)}
        className="h-10 min-w-[8.5rem] cursor-pointer appearance-none rounded-lg border-0 bg-sky-100 py-2 pl-3 pr-9 text-sm font-medium text-sky-800 shadow-sm transition hover:bg-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:opacity-60 dark:bg-slate-800 dark:text-sky-200 dark:hover:bg-slate-700"
        aria-label={ariaLabel}
        aria-busy={pending}
      >
        <option value="fr">Français</option>
        <option value="en">English</option>
      </select>
      <span
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-sky-600 dark:text-sky-400"
        aria-hidden
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </div>
  );
}
