"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_NAV_GROUPS } from "@/config/admin-nav";
import { AdminNavIcon } from "@/components/admin/AdminNavIcon";
import { LogoutButton } from "@/components/admin/LogoutButton";

type Props = {
  onNavigate?: () => void;
  desktopCollapsed: boolean;
  onToggleDesktopCollapse: () => void;
  unreadMessages?: number;
};

export function AdminSidebar({
  onNavigate,
  desktopCollapsed,
  onToggleDesktopCollapse,
  unreadMessages = 0,
}: Props) {
  const pathname = usePathname();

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
    <div className="flex h-full min-h-0 flex-col bg-white text-slate-800">
      <div
        className={`admin-sidebar-brand flex items-center justify-between px-4 py-4 lg:px-3 lg:pt-5 lg:pb-3 ${
          desktopCollapsed ? "lg:justify-center lg:flex-col lg:gap-2" : ""
        }`}
      >
        <Link
          href="/admin"
          className={`flex min-w-0 items-center gap-2.5 font-semibold tracking-tight text-slate-900 ${
            desktopCollapsed ? "lg:w-full lg:justify-center" : ""
          }`}
          onClick={onNavigate}
        >
          <span className="admin-sidebar-brand-badge" aria-hidden>
            P
          </span>
          <span className={desktopCollapsed ? "truncate lg:sr-only" : "min-w-0"}>
            <span className="block truncate">Portefolio</span>
            <span className={`admin-sidebar-subtitle ${desktopCollapsed ? "lg:sr-only" : ""}`}>
              Administration
            </span>
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onToggleDesktopCollapse}
            className="hidden rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 lg:inline-flex"
            aria-label={desktopCollapsed ? "Agrandir la barre latérale" : "Réduire la barre latérale"}
            title={desktopCollapsed ? "Agrandir le menu" : "Réduire le menu"}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                className={desktopCollapsed ? "hidden" : undefined}
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 5l7 7-7 7M5 5v14"
                className={desktopCollapsed ? undefined : "hidden"}
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={onNavigate}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            aria-label="Fermer le menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-3 lg:px-2" aria-label="Navigation administration">
        {ADMIN_NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-4 last:mb-0">
            <p className={`admin-nav-label mb-2 px-2 ${desktopCollapsed ? "lg:hidden" : ""}`}>{group.label}</p>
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
                      <AdminNavIcon href={item.href} className="h-5 w-5 shrink-0" />
                      <span className={desktopCollapsed ? "lg:sr-only" : ""}>{item.label}</span>
                      {count > 0 && !desktopCollapsed ? (
                        <span className="admin-nav-badge">{count > 99 ? "99+" : count}</span>
                      ) : null}
                      {count > 0 && desktopCollapsed ? (
                        <span className="absolute top-1 right-1 hidden h-2 w-2 rounded-full bg-[#04BBFF] lg:block" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-200 p-3">
        <LogoutButton collapseToIconOnDesktop={desktopCollapsed} />
        <Link
          href="/"
          onClick={onNavigate}
          title="Site public"
          className={`admin-btn-secondary mt-2 flex w-full gap-2 ${desktopCollapsed ? "lg:px-0" : ""}`}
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
