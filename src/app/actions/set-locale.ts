"use server";

import { cookies } from "next/headers";
import type { Locale } from "@/i18n/dictionaries";

const COOKIE = "NEXT_LOCALE";

export async function setLocaleCookie(locale: Locale) {
  if (locale !== "fr" && locale !== "en") return;
  const jar = await cookies();
  jar.set(COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: false,
  });
}
