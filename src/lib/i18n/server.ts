import { cookies } from "next/headers";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { dictionaries } from "@/i18n/dictionaries";

const COOKIE = "NEXT_LOCALE";

export async function getLocale(): Promise<Locale> {
  const v = (await cookies()).get(COOKIE)?.value;
  return v === "en" ? "en" : "fr";
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.fr;
}

export function buildPublicNav(t: Dictionary) {
  return [
    { href: "/", label: t.nav.home },
    { href: "/a-propos", label: t.nav.about },
    { href: "/projets", label: t.nav.projects },
    { href: "/designs", label: t.nav.designs },
    { href: "/services", label: t.nav.services },
    { href: "/cv", label: t.nav.cv },
    { href: "/contact", label: t.nav.contact },
  ] as const;
}
