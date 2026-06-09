"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_NAV_GROUPS } from "@/config/admin-nav";
import { AdminNavIcon } from "@/components/admin/AdminNavIcon";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { adminBrandInitials, adminFirstName } from "@/lib/admin/branding";

type Profile = {
  name: string | null;
  photoUrl: string | null;
  title: string | null;
};

type Props = {
  profile: Profile | null;
  onNavigate?: () => void;
  desktopCollapsed: boolean;
  onToggleDesktopCollapse: () => void;
  unreadMessages?: number;
};

export function AdminSidebar({
  profile,
  onNavigate,
  desktopCollapsed,
  onToggleDesktopCollapse,
  unreadMessages = 0,
}: Props) {
  const pathname = usePathname();
  const name = profile?.name?.trim() || "Portfolio";
  const initials = adminBrandInitials(name);
  const firstName = adminFirstName(name);

  function isActive(href: string) {
    return href === "/admin"
      ? pathname === "/admin"
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  function badgeCount(badgeKey?: string) {
    if (badgeKey === "messages" && unreadMessages > 0) return unreadMessages;
    return 0;
  }

  return (
    <div className="admin-sidebar-inner">
      {!desktopCollapsed ? (
        <div className="admin-sidebar-profile">
          <div className="flex items-center gap-3">
            <div className="admin-sidebar-profile-avatar">
              {profile?.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={profile.photoUrl} alt="" />
              ) : (
                initials
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="admin-sidebar-profile-name truncate">{firstName}</p>
              <p className="admin-sidebar-profile-role flex items-center gap-1.5">
                <span className="admin-sidebar-profile-dot" aria-hidden />
                {profile?.title?.trim() || "Administrateur"}
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleDesktopCollapse}
              className="hidden shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white lg:inline-flex"
              aria-label="Réduire la barre latérale"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onNavigate}
              className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Fermer le menu"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <div className="admin-sidebar-brand flex justify-center py-3">
          <button
            type="button"
            onClick={onToggleDesktopCollapse}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Agrandir la barre latérale"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5v14" />
            </svg>
          </button>
        </div>
      )}

      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-2" aria-label="Navigation administration">
        {ADMIN_NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-4 last:mb-0">
            <p className={`admin-nav-label mb-2 px-2 ${desktopCollapsed ? "lg:sr-only" : ""}`}>{group.label}</p>
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href);
                const count = badgeCount(item.badgeKey);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      title={item.label}
                      className={`admin-nav-link ${active ? "admin-nav-link-active" : ""} ${
                        desktopCollapsed ? "lg:justify-center lg:px-2" : ""
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      <span className="admin-nav-icon-wrap">
                        <AdminNavIcon href={item.href} className="h-4 w-4" />
                      </span>
                      <span className={desktopCollapsed ? "lg:sr-only" : ""}>{item.label}</span>
                      {count > 0 && !desktopCollapsed ? (
                        <span className={`admin-nav-badge ${count > 0 ? "admin-nav-badge--pulse" : ""}`}>
                          {count > 99 ? "99+" : count}
                        </span>
                      ) : null}
                      {count > 0 && desktopCollapsed ? (
                        <span className="absolute top-1.5 right-1.5 hidden h-2 w-2 rounded-full bg-[#04BBFF] lg:block" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="admin-sidebar-footer">
        <LogoutButton collapseToIconOnDesktop={desktopCollapsed} variant="dark" />
        <Link
          href="/"
          onClick={onNavigate}
          title="Site public"
          className={`admin-btn-ghost mt-2 ${desktopCollapsed ? "lg:px-0" : ""}`}
        >
          <svg
            className={`h-4 w-4 shrink-0 ${desktopCollapsed ? "lg:mx-auto" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.75}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
          <span className={desktopCollapsed ? "lg:sr-only" : ""}>Site public</span>
        </Link>
      </div>
    </div>
  );
}
