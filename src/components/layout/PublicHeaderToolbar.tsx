"use client";

import type { Locale } from "@/i18n/dictionaries";
import { LanguageSelect } from "@/components/layout/LanguageSelect";

type Props = {
  locale: Locale;
  common: {
    languageSelect: string;
  };
};

export function PublicHeaderToolbar({ locale, common }: Props) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <LanguageSelect locale={locale} ariaLabel={common.languageSelect} />
    </div>
  );
}
