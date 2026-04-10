"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { getAdminPageTitle } from "@/config/admin-nav";

type Props = {
  children: React.ReactNode;
};

const STORAGE_KEY = "portefolio-admin-sidebar-collapsed";

/** Hauteurs alignées uniquement sur le header (h-14 / md:h-16). */
const MAIN_TOP = "pt-14 md:pt-16";
const MAIN_MIN_H = "min-h-[calc(100dvh-3.5rem)] md:min-h-[calc(100dvh-4rem)]";

export function AdminShell({ children }: Props) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const title = getAdminPageTitle(pathname);

  useEffect(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === "1") setDesktopCollapsed(true);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [sidebarOpen]);

  function toggleDesktopCollapse() {
    setDesktopCollapsed((c) => {
      const next = !c;
      try {
        localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  const sidebarWidthLg = desktopCollapsed ? "lg:w-[4.5rem]" : "lg:w-64";
  const mainMarginLg = desktopCollapsed ? "lg:ml-[4.5rem]" : "lg:ml-64";

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <AdminHeader
        title={title}
        menuOpen={sidebarOpen}
        onOpenSidebar={() => setSidebarOpen(true)}
        sidebarCollapsedDesktop={desktopCollapsed}
        onToggleSidebarDesktop={toggleDesktopCollapse}
      />

      {sidebarOpen ? (
        <button
          type="button"
          className="fixed top-0 left-0 right-0 bottom-0 z-[88] bg-zinc-950/50 backdrop-blur-sm lg:hidden"
          aria-label="Fermer le menu"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <aside
        id="admin-sidebar"
        className={
          "fixed top-0 bottom-0 left-0 z-[92] flex w-[min(18rem,88vw)] flex-col overflow-hidden border-r border-zinc-200/90 bg-white shadow-xl transition-transform duration-200 ease-out dark:border-zinc-800 dark:bg-zinc-900 lg:shadow-none lg:transition-[width] lg:duration-300 lg:ease-out " +
          sidebarWidthLg +
          " " +
          (sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")
        }
      >
        <AdminSidebar onNavigate={() => setSidebarOpen(false)} desktopCollapsed={desktopCollapsed} />
      </aside>

      <main className={`mx-auto w-full max-w-6xl overflow-y-auto overscroll-contain p-4 md:p-6 lg:p-8 lg:transition-[margin-left] lg:duration-300 lg:ease-out ${mainMarginLg} ${MAIN_TOP} ${MAIN_MIN_H}`}>
        {children}
      </main>
    </div>
  );
}
