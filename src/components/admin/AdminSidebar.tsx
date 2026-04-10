"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_NAV } from "@/config/admin-nav";
import { AdminNavIcon } from "@/components/admin/AdminNavIcon";
import { LogoutButton } from "@/components/admin/LogoutButton";

type Props = {
  onNavigate?: () => void;
  desktopCollapsed: boolean;
};

export function AdminSidebar({ onNavigate, desktopCollapsed }: Props) {
  const pathname = usePathname();

  return (
    <div className="flex h-full min-h-0 flex-col bg-white dark:bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-4 dark:border-zinc-800 lg:px-3 lg:pt-5 lg:pb-3">
        <Link
          href="/admin"
          className={`flex min-w-0 items-center gap-2 font-bold tracking-tight text-zinc-900 dark:text-zinc-50 ${
            desktopCollapsed ? "lg:w-full lg:justify-center" : ""
          }`}
          onClick={onNavigate}
        >
          <span className={desktopCollapsed ? "truncate lg:sr-only" : "truncate"}>Admin</span>
          {desktopCollapsed ? (
            <span
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-sm font-black text-white shadow-sm lg:flex"
              aria-hidden
            >
              P
            </span>
          ) : null}
        </Link>
        <button
          type="button"
          onClick={onNavigate}
          className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
          aria-label="Fermer le menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-3 lg:px-2" aria-label="Navigation administration">
        <p
          className={`mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 ${
            desktopCollapsed ? "lg:hidden" : ""
          }`}
        >
          Menu
        </p>
        <ul className="flex flex-col gap-0.5">
          {ADMIN_NAV.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  title={item.label}
                  className={
                    active
                      ? `flex items-center gap-3 rounded-lg bg-emerald-600 px-3 py-2.5 text-sm font-medium text-white shadow-sm dark:bg-emerald-500 ${
                          desktopCollapsed ? "lg:justify-center lg:px-2" : ""
                        }`
                      : `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70 ${
                          desktopCollapsed ? "lg:justify-center lg:px-2" : ""
                        }`
                  }
                  aria-current={active ? "page" : undefined}
                >
                  <AdminNavIcon href={item.href} className="h-5 w-5 shrink-0 opacity-90" />
                  <span className={desktopCollapsed ? "lg:sr-only" : ""}>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-zinc-200 p-3 dark:border-zinc-800">
        <LogoutButton collapseToIconOnDesktop={desktopCollapsed} />
        <Link
          href="/"
          onClick={onNavigate}
          title="Site public"
          className={`mt-3 flex items-center justify-center gap-2 rounded-lg py-2 text-center text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100 ${
            desktopCollapsed ? "lg:px-0" : ""
          }`}
        >
          <svg
            className={`h-5 w-5 shrink-0 ${desktopCollapsed ? "hidden lg:inline" : "hidden"}`}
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
          <span className={desktopCollapsed ? "lg:sr-only" : ""}>← Site public</span>
        </Link>
      </div>
    </div>
  );
}
