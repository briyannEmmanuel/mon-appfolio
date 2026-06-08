import type { Metadata } from "next";
import Link from "next/link";
import { AdminActivityFeed } from "@/components/admin/AdminActivityFeed";
import { AdminNavIcon } from "@/components/admin/AdminNavIcon";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStatCard } from "@/components/admin/AdminStatCard";
import { ADMIN_NAV } from "@/config/admin-nav";
import { getAdminDashboardStats, getAdminRecentActivity } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Admin",
};

const DASHBOARD_LINKS = ADMIN_NAV.filter((item) => item.href !== "/admin");

export default async function AdminDashboardPage() {
  const [stats, activity] = await Promise.all([getAdminDashboardStats(), getAdminRecentActivity(6)]);

  const priorities = [
    stats.unreadMessages > 0
      ? {
          href: "/admin/messages",
          label: `${stats.unreadMessages} message${stats.unreadMessages > 1 ? "s" : ""} non lu${stats.unreadMessages > 1 ? "s" : ""}`,
          alert: true,
        }
      : null,
    stats.projectDrafts > 0
      ? {
          href: "/admin/projets",
          label: `${stats.projectDrafts} projet${stats.projectDrafts > 1 ? "s" : ""} en brouillon`,
          alert: false,
        }
      : null,
    stats.designDrafts > 0
      ? {
          href: "/admin/designs",
          label: `${stats.designDrafts} design${stats.designDrafts > 1 ? "s" : ""} en brouillon`,
          alert: false,
        }
      : null,
  ].filter(Boolean) as { href: string; label: string; alert: boolean }[];

  return (
    <div>
      <AdminPageHeader
        title="Tableau de bord"
        description="Vue d'ensemble de votre portfolio et accès rapide aux sections de gestion."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AdminStatCard
          value={stats.projects}
          label="Projets"
          hint={
            stats.projectDrafts > 0
              ? `${stats.projectDrafts} brouillon${stats.projectDrafts > 1 ? "s" : ""}`
              : "Tous publiés"
          }
          href="/admin/projets"
          iconHref="/admin/projets"
          tone="sky"
        />
        <AdminStatCard
          value={stats.designs}
          label="Designs"
          hint={
            stats.designDrafts > 0
              ? `${stats.designDrafts} brouillon${stats.designDrafts > 1 ? "s" : ""}`
              : "Tous publiés"
          }
          href="/admin/designs"
          iconHref="/admin/designs"
          tone="cyan"
        />
        <AdminStatCard
          value={stats.unreadMessages}
          label="Messages non lus"
          hint={stats.messages > 0 ? `${stats.messages} au total` : "Aucun message"}
          href="/admin/messages"
          iconHref="/admin/messages"
          tone="amber"
        />
        <AdminStatCard
          value={stats.services + stats.skills}
          label="Services & compétences"
          hint={`${stats.services} service${stats.services > 1 ? "s" : ""} · ${stats.skills} compétence${stats.skills > 1 ? "s" : ""}`}
          href="/admin/services"
          iconHref="/admin/services"
          tone="emerald"
        />
      </div>

      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <section className="admin-card overflow-hidden">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="admin-section-title">Activité récente</h2>
            <p className="mt-0.5 text-xs text-slate-500">Dernières modifications et messages reçus</p>
          </div>
          <AdminActivityFeed items={activity} />
        </section>

        <section className="admin-card overflow-hidden">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="admin-section-title">À traiter</h2>
            <p className="mt-0.5 text-xs text-slate-500">Éléments qui demandent votre attention</p>
          </div>
          <div className="p-4">
            {priorities.length === 0 ? (
              <p className="text-sm text-slate-500">Rien en attente — tout est à jour.</p>
            ) : (
              <ul className="admin-priority-list">
                {priorities.map((item) => (
                  <li key={item.href + item.label}>
                    <Link
                      href={item.href}
                      className={`admin-priority-item ${item.alert ? "admin-priority-item--alert" : ""}`}
                    >
                      <span aria-hidden>{item.alert ? "●" : "○"}</span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      <h2 className="admin-section-title mb-3">Accès rapide</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DASHBOARD_LINKS.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="admin-dash-card group">
              <span className="admin-dash-card-icon">
                <AdminNavIcon href={item.href} className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{item.label}</span>
                <span className="mt-0.5 block text-xs text-slate-500 group-hover:text-slate-600">
                  Gérer {item.label.toLowerCase()}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
