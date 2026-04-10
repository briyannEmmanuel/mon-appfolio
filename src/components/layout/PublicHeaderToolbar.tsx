"use client";

import type { Locale } from "@/i18n/dictionaries";
import { LanguageSelect } from "@/components/layout/LanguageSelect";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

type Props = {
  locale: Locale;
  common: {
    languageSelect: string;
    themeUseLight: string;
    themeUseDark: string;
  };
};

export function PublicHeaderToolbar({ locale, common }: Props) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <ThemeToggle labelLight={common.themeUseLight} labelDark={common.themeUseDark} />
      <LanguageSelect locale={locale} ariaLabel={common.languageSelect} />
    </div>
  );
}
