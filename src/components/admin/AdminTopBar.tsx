"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getAdminBreadcrumbs } from "@/config/admin-nav";
import { adminBrandInitials } from "@/lib/admin/branding";

type Profile = {
  name: string | null;
  photoUrl: string | null;
  title: string | null;
};

type Props = {
  profile: Profile | null;
  onOpenSidebar: () => void;
  onOpenCommand: () => void;
};

export function AdminTopBar({ profile, onOpenSidebar, onOpenCommand }: Props) {
  const pathname = usePathname();
  const crumbs = getAdminBreadcrumbs(pathname);
  const name = profile?.name?.trim() || "Portfolio";
  const initials = adminBrandInitials(name);

  const dateLabel = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  return (
    <header className="admin-topbar">
      <div className="admin-topbar-accent" aria-hidden />

      <button
        type="button"
        onClick={onOpenSidebar}
        className="inline-flex rounded-lg p-2 text-white transition hover:bg-white/20 lg:hidden"
        aria-label="Ouvrir le menu"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <nav className="admin-breadcrumb min-w-0 flex-1" aria-label="Fil d'Ariane">
        {crumbs.map((crumb, i) => (
          <span key={crumb.href + crumb.label} className="flex items-center gap-1.5">
            {i > 0 ? <span className="admin-breadcrumb-sep">/</span> : null}
            {i === crumbs.length - 1 ? (
              <span className="admin-breadcrumb-current truncate">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="truncate">
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      <button type="button" onClick={onOpenCommand} className="admin-btn-cmd">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        Rechercher…
        <kbd>⌘K</kbd>
      </button>

      <p className="hidden text-xs text-sky-100 capitalize xl:block">{dateLabel}</p>

      <div
        className="hidden h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/25 bg-white/15 text-xs font-bold text-white sm:flex"
        title={name}
      >
        {profile?.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.photoUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          initials
        )}
      </div>
    </header>
  );
}
