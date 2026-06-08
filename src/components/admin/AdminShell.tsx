"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminToast } from "@/components/admin/AdminToast";

type Props = {
  children: React.ReactNode;
  unreadMessages?: number;
};

const STORAGE_KEY = "portefolio-admin-sidebar-collapsed";

export function AdminShell({ children, unreadMessages = 0 }: Props) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [prefsReady, setPrefsReady] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === "1") setDesktopCollapsed(true);
    } catch {
      /* ignore */
    } finally {
      setPrefsReady(true);
    }
  }, []);

  const collapsed = prefsReady && desktopCollapsed;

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

  const sidebarWidthLg = collapsed ? "lg:w-[4.5rem]" : "lg:w-64";
  const mainMarginLg = collapsed ? "lg:ml-[4.5rem]" : "lg:ml-64";

  return (
    <div className="admin-shell">
      <Suspense fallback={null}>
        <AdminToast />
      </Suspense>

      <button
        type="button"
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-[80] inline-flex rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-50 lg:hidden"
        aria-expanded={sidebarOpen}
        aria-controls="admin-sidebar"
        aria-label="Ouvrir le menu"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {sidebarOpen ? (
        <button
          type="button"
          className="admin-overlay fixed top-0 right-0 bottom-0 left-0 z-[88] lg:hidden"
          aria-label="Fermer le menu"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <aside
        id="admin-sidebar"
        className={
          "admin-sidebar fixed top-0 bottom-0 left-0 z-[92] flex w-[min(18rem,88vw)] flex-col overflow-hidden shadow-lg transition-transform duration-200 ease-out lg:shadow-none lg:transition-[width] lg:duration-300 lg:ease-out " +
          sidebarWidthLg +
          " " +
          (sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")
        }
      >
        <AdminSidebar
          onNavigate={() => setSidebarOpen(false)}
          desktopCollapsed={collapsed}
          onToggleDesktopCollapse={toggleDesktopCollapse}
          unreadMessages={unreadMessages}
        />
      </aside>

      <main
        className={`min-h-screen overflow-y-auto overscroll-contain p-4 pt-16 md:p-6 md:pt-16 lg:p-8 lg:pt-8 lg:transition-[margin-left] lg:duration-300 lg:ease-out ${mainMarginLg} mx-auto w-full max-w-6xl`}
      >
        {children}
      </main>
    </div>
  );
}
