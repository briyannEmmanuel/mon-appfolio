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
    <footer className="mt-auto border-t border-slate-200 bg-slate-100/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-900">{profile?.name ?? "Portfolio"}</p>
          {profile?.email ? (
            <p>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm text-slate-600 underline-offset-4 transition hover:text-sky-600 hover:underline"
              >
                {profile.email}
              </a>
            </p>
          ) : null}
          <SocialLinks profile={profile} />
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} — {t.footer.rights}
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm">
          <Link
            href="/mentions-legales"
            className="font-medium text-slate-600 underline-offset-4 transition hover:text-sky-600 hover:underline"
          >
            {t.footer.legal}
          </Link>
          <Link
            href="/confidentialite"
            className="font-medium text-slate-600 underline-offset-4 transition hover:text-sky-600 hover:underline"
          >
            {t.footer.privacy}
          </Link>
          <Link
            href="/contact"
            className="font-medium text-slate-600 underline-offset-4 transition hover:text-sky-600 hover:underline"
          >
            {t.footer.contact}
          </Link>
        </div>
      </div>
    </footer>
  );
}
