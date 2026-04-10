import type { Profile } from "@prisma/client";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { HeaderBar } from "@/components/layout/HeaderBar";

type Props = {
  profile: Profile | null;
  locale: Locale;
  common: Dictionary["common"];
  navItems: { href: string; label: string }[];
};

export function Header({ profile, locale, common, navItems }: Props) {
  return <HeaderBar profile={profile} locale={locale} common={common} navItems={navItems} />;
}
