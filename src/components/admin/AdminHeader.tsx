"use client";

import Link from "next/link";

type Props = {
  title: string;
  onOpenSidebar: () => void;
  menuOpen: boolean;
  sidebarCollapsedDesktop: boolean;
  onToggleSidebarDesktop: () => void;
};

export function AdminHeader({
  title,
  onOpenSidebar,
  menuOpen,
  sidebarCollapsedDesktop,
  onToggleSidebarDesktop,
}: Props) {
  return (
    <header
      data-collapsed={sidebarCollapsedDesktop ? "true" : "false"}
      className="fixed top-0 left-0 right-0 z-[90] flex h-14 shrink-0 items-center gap-3 border-b border-zinc-200 bg-white/95 px-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/95 md:h-16 md:gap-4 md:px-6 lg:left-64 lg:transition-[left] lg:duration-300 lg:ease-out data-[collapsed=true]:lg:left-[4.5rem]"
    >
      <button
        type="button"
        onClick={onOpenSidebar}
        className="inline-flex rounded-lg p-2 text-zinc-700 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 lg:hidden dark:text-zinc-200 dark:hover:bg-zinc-800/70 dark:focus-visible:outline-emerald-400"
        aria-expanded={menuOpen}
        aria-controls="admin-sidebar"
        aria-label="Ouvrir le menu de navigation"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <button
        type="button"
        onClick={onToggleSidebarDesktop}
        className="hidden rounded-lg p-2 text-zinc-700 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-500 lg:inline-flex dark:text-zinc-200 dark:hover:bg-zinc-800/70 dark:focus-visible:outline-emerald-400"
        aria-label={sidebarCollapsedDesktop ? "Agrandir la barre latérale" : "Réduire la barre latérale"}
        title={sidebarCollapsedDesktop ? "Agrandir le menu" : "Réduire le menu"}
      >
        {sidebarCollapsedDesktop ? (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5v14" />
          </svg>
        ) : (
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-base font-semibold tracking-tight text-zinc-900 md:text-lg dark:text-zinc-50">
          {title}
        </h1>
        <p className="hidden text-xs text-emerald-700 sm:block dark:text-emerald-400">Portefolio — administration</p>
      </div>

      <Link
        href="/"
        className="shrink-0 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200 dark:hover:bg-emerald-900/40 sm:text-sm"
      >
        Voir le site
      </Link>
    </header>
  );
}
