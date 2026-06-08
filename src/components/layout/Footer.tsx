import Link from "next/link";
import type { Profile } from "@prisma/client";
import type { Dictionary } from "@/i18n/dictionaries";
import { SocialLinks } from "@/components/layout/SocialLinks";

type Props = {
  profile: Profile | null;
  t: Dictionary;
};

export function Footer({ profile, t }: Props) {
  return (
    <footer className="mt-auto border-t border-sky-700/40 bg-sky-600 shadow-lg backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 md:flex-row md:items-start md:justify-between md:gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-white">{profile?.name ?? "Portfolio"}</p>
          {profile?.email ? (
            <p>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm text-sky-100 underline-offset-4 transition hover:text-white hover:underline"
              >
                {profile.email}
              </a>
            </p>
          ) : null}
          <SocialLinks
            profile={profile}
            linkClassName="text-sm font-medium text-sky-100 underline-offset-4 hover:text-white hover:underline"
          />
          <p className="text-sm text-sky-200">
            © {new Date().getFullYear()} — {t.footer.rights}
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm">
          <Link
            href="/mentions-legales"
            className="font-medium text-sky-100 underline-offset-4 transition hover:text-white hover:underline"
          >
            {t.footer.legal}
          </Link>
          <Link
            href="/confidentialite"
            className="font-medium text-sky-100 underline-offset-4 transition hover:text-white hover:underline"
          >
            {t.footer.privacy}
          </Link>
          <Link
            href="/contact"
            className="font-medium text-sky-100 underline-offset-4 transition hover:text-white hover:underline"
          >
            {t.footer.contact}
          </Link>
        </div>
      </div>
    </footer>
  );
}
