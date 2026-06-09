"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AdminCommandPalette, useAdminCommandPalette } from "@/components/admin/AdminCommandPalette";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminToast } from "@/components/admin/AdminToast";
import { AdminTopBar } from "@/components/admin/AdminTopBar";

type Profile = {
  name: string | null;
  photoUrl: string | null;
  title: string | null;
};

type Props = {
  children: React.ReactNode;
  unreadMessages?: number;
  profile: Profile | null;
};

const STORAGE_KEY = "portefolio-admin-sidebar-collapsed";

function AdminShell({ children, unreadMessages = 0, profile }: Props) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [prefsReady, setPrefsReady] = useState(false);
  const { open, openPalette, closePalette } = useAdminCommandPalette();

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

  const sidebarWidthLg = collapsed ? "lg:w-[4.5rem]" : "lg:w-[17rem]";
  const mainWrapClass = collapsed ? "admin-main-wrap admin-main-wrap--collapsed" : "admin-main-wrap";

  return (
    <div className="admin-shell">
      <Suspense fallback={null}>
        <AdminToast />
      </Suspense>

      <AdminCommandPalette open={open} onClose={closePalette} />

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
          "admin-sidebar fixed top-0 bottom-0 left-0 z-[92] flex w-[min(18rem,88vw)] flex-col overflow-hidden transition-transform duration-200 ease-out lg:transition-[width] lg:duration-300 lg:ease-out " +
          sidebarWidthLg +
          " " +
          (sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")
        }
      >
        <AdminSidebar
          profile={profile}
          onNavigate={() => setSidebarOpen(false)}
          desktopCollapsed={collapsed}
          onToggleDesktopCollapse={toggleDesktopCollapse}
          unreadMessages={unreadMessages}
        />
      </aside>

      <div className={mainWrapClass}>
        <AdminTopBar profile={profile} onOpenSidebar={() => setSidebarOpen(true)} onOpenCommand={openPalette} />
        <main className="admin-main mx-auto w-full max-w-7xl">{children}</main>
      </div>
    </div>
  );
}

export { AdminShell };
export default AdminShell;
